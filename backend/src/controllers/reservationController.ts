import { Request, Response } from 'express';
import { getRepository } from 'typeorm';
import { Reservation, ReservationStatus, ReservationType } from '../models/Reservation';
import { User } from '../models/User';
import { SkiRental } from '../models/SkiRental';
import { SkiSchool } from '../models/SkiSchool';
import { AuthRequest } from '../middleware/auth';
import { logger } from '../utils/logger';
import { sendReservationEmail } from '../services/emailService';

export const createReservation = async (req: Request, res: Response) => {
  try {
    const {
      type,
      reservationDate,
      startTime,
      endTime,
      totalPrice,
      notes,
      userInfo,
      skiRentalData,
      skiSchoolData
    } = req.body;

    const reservationRepository = getRepository(Reservation);
    const userRepository = getRepository(User);

    // Find or create user
    let user = await userRepository.findOne({ where: { email: userInfo.email } });
    
    if (!user) {
      user = userRepository.create({
        firstName: userInfo.firstName,
        lastName: userInfo.lastName,
        email: userInfo.email,
        phone: userInfo.phone,
        role: 'customer'
      });
      await userRepository.save(user);
    }

    // Create reservation
    const reservation = reservationRepository.create({
      type,
      reservationDate: new Date(reservationDate),
      startTime,
      endTime,
      totalPrice,
      notes,
      userId: user.id,
      status: ReservationStatus.PENDING
    });

    await reservationRepository.save(reservation);

    // Create related data based on type
    if (type === ReservationType.SKI_RENTAL && skiRentalData) {
      const skiRentalRepository = getRepository(SkiRental);
      const skiRental = skiRentalRepository.create({
        ...skiRentalData,
        reservationId: reservation.id
      });
      await skiRentalRepository.save(skiRental);
    }

    if (type === ReservationType.SKI_SCHOOL && skiSchoolData) {
      const skiSchoolRepository = getRepository(SkiSchool);
      const skiSchool = skiSchoolRepository.create({
        ...skiSchoolData,
        reservationId: reservation.id
      });
      await skiSchoolRepository.save(skiSchool);
    }

    // Send email notifications
    await sendReservationEmail(user, reservation, type);

    logger.info('Reservation created successfully', {
      reservationId: reservation.id,
      userId: user.id,
      type
    });

    res.status(201).json({
      success: true,
      data: {
        reservation: {
          id: reservation.id,
          type: reservation.type,
          status: reservation.status,
          reservationDate: reservation.reservationDate,
          startTime: reservation.startTime,
          endTime: reservation.endTime,
          totalPrice: reservation.totalPrice
        }
      }
    });
  } catch (error) {
    logger.error('Create reservation error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to create reservation',
        code: 'RESERVATION_CREATE_ERROR'
      }
    });
  }
};

export const getReservations = async (req: AuthRequest, res: Response) => {
  try {
    const { user } = req;
    const { type, status, page = 1, limit = 10 } = req.query;

    const reservationRepository = getRepository(Reservation);
    const queryBuilder = reservationRepository
      .createQueryBuilder('reservation')
      .leftJoinAndSelect('reservation.user', 'user')
      .leftJoinAndSelect('reservation.skiRental', 'skiRental')
      .leftJoinAndSelect('reservation.skiSchool', 'skiSchool')
      .where('reservation.userId = :userId', { userId: user!.id });

    if (type) {
      queryBuilder.andWhere('reservation.type = :type', { type });
    }

    if (status) {
      queryBuilder.andWhere('reservation.status = :status', { status });
    }

    const [reservations, total] = await queryBuilder
      .orderBy('reservation.createdAt', 'DESC')
      .skip((Number(page) - 1) * Number(limit))
      .take(Number(limit))
      .getManyAndCount();

    res.json({
      success: true,
      data: {
        reservations,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / Number(limit))
        }
      }
    });
  } catch (error) {
    logger.error('Get reservations error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to get reservations',
        code: 'RESERVATIONS_GET_ERROR'
      }
    });
  }
};

export const getReservationById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { user } = req;

    const reservationRepository = getRepository(Reservation);
    const reservation = await reservationRepository.findOne({
      where: { id, userId: user!.id },
      relations: ['user', 'skiRental', 'skiSchool']
    });

    if (!reservation) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Reservation not found',
          code: 'RESERVATION_NOT_FOUND'
        }
      });
    }

    res.json({
      success: true,
      data: { reservation }
    });
  } catch (error) {
    logger.error('Get reservation error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to get reservation',
        code: 'RESERVATION_GET_ERROR'
      }
    });
  }
};

export const updateReservation = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;
    const { user } = req;

    const reservationRepository = getRepository(Reservation);
    const reservation = await reservationRepository.findOne({
      where: { id, userId: user!.id }
    });

    if (!reservation) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Reservation not found',
          code: 'RESERVATION_NOT_FOUND'
        }
      });
    }

    if (status) {
      reservation.status = status as ReservationStatus;
      if (status === ReservationStatus.CONFIRMED) {
        reservation.confirmedAt = new Date();
        reservation.confirmedBy = user!.id;
      }
    }

    if (notes) {
      reservation.notes = notes;
    }

    await reservationRepository.save(reservation);

    logger.info('Reservation updated successfully', {
      reservationId: reservation.id,
      userId: user!.id,
      status: reservation.status
    });

    res.json({
      success: true,
      data: { reservation }
    });
  } catch (error) {
    logger.error('Update reservation error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to update reservation',
        code: 'RESERVATION_UPDATE_ERROR'
      }
    });
  }
};

export const cancelReservation = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { user } = req;

    const reservationRepository = getRepository(Reservation);
    const reservation = await reservationRepository.findOne({
      where: { id, userId: user!.id }
    });

    if (!reservation) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Reservation not found',
          code: 'RESERVATION_NOT_FOUND'
        }
      });
    }

    if (reservation.status === ReservationStatus.CANCELLED) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Reservation is already cancelled',
          code: 'RESERVATION_ALREADY_CANCELLED'
        }
      });
    }

    reservation.status = ReservationStatus.CANCELLED;
    await reservationRepository.save(reservation);

    logger.info('Reservation cancelled successfully', {
      reservationId: reservation.id,
      userId: user!.id
    });

    res.json({
      success: true,
      data: { reservation }
    });
  } catch (error) {
    logger.error('Cancel reservation error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to cancel reservation',
        code: 'RESERVATION_CANCEL_ERROR'
      }
    });
  }
}; 