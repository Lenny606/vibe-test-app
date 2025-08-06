import { Request, Response } from 'express';
import { getRepository } from 'typeorm';
import { Reservation, ReservationStatus, ReservationType } from '../models/Reservation';
import { User, UserRole } from '../models/User';
import { AuthRequest } from '../middleware/auth';
import { logger } from '../utils/logger';

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const reservationRepository = getRepository(Reservation);
    const userRepository = getRepository(User);

    // Get counts by status
    const pendingCount = await reservationRepository.count({ where: { status: ReservationStatus.PENDING } });
    const confirmedCount = await reservationRepository.count({ where: { status: ReservationStatus.CONFIRMED } });
    const cancelledCount = await reservationRepository.count({ where: { status: ReservationStatus.CANCELLED } });
    const completedCount = await reservationRepository.count({ where: { status: ReservationStatus.COMPLETED } });

    // Get counts by type
    const skiRentalCount = await reservationRepository.count({ where: { type: ReservationType.SKI_RENTAL } });
    const skiSchoolCount = await reservationRepository.count({ where: { type: ReservationType.SKI_SCHOOL } });

    // Get total users
    const totalUsers = await userRepository.count();
    const totalReservations = await reservationRepository.count();

    // Get recent reservations
    const recentReservations = await reservationRepository.find({
      relations: ['user'],
      order: { createdAt: 'DESC' },
      take: 5
    });

    // Get revenue stats (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const recentReservationsForRevenue = await reservationRepository.find({
      where: {
        createdAt: { $gte: thirtyDaysAgo } as any,
        status: ReservationStatus.CONFIRMED
      }
    });

    const totalRevenue = recentReservationsForRevenue.reduce((sum, reservation) => sum + Number(reservation.totalPrice), 0);

    res.json({
      success: true,
      data: {
        stats: {
          totalReservations,
          totalUsers,
          pendingCount,
          confirmedCount,
          cancelledCount,
          completedCount,
          skiRentalCount,
          skiSchoolCount,
          totalRevenue: Math.round(totalRevenue * 100) / 100
        },
        recentReservations
      }
    });
  } catch (error) {
    logger.error('Get dashboard stats error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to get dashboard stats',
        code: 'DASHBOARD_STATS_ERROR'
      }
    });
  }
};

export const getAllReservations = async (req: Request, res: Response) => {
  try {
    const { type, status, page = 1, limit = 20, search } = req.query;
    const reservationRepository = getRepository(Reservation);

    const queryBuilder = reservationRepository
      .createQueryBuilder('reservation')
      .leftJoinAndSelect('reservation.user', 'user')
      .leftJoinAndSelect('reservation.skiRental', 'skiRental')
      .leftJoinAndSelect('reservation.skiSchool', 'skiSchool');

    if (type) {
      queryBuilder.andWhere('reservation.type = :type', { type });
    }

    if (status) {
      queryBuilder.andWhere('reservation.status = :status', { status });
    }

    if (search) {
      queryBuilder.andWhere(
        '(user.firstName LIKE :search OR user.lastName LIKE :search OR user.email LIKE :search)',
        { search: `%${search}%` }
      );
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
    logger.error('Get all reservations error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to get reservations',
        code: 'RESERVATIONS_GET_ERROR'
      }
    });
  }
};

export const getReservationById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const reservationRepository = getRepository(Reservation);

    const reservation = await reservationRepository.findOne({
      where: { id },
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

export const updateReservationStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const { user } = req;

    const reservationRepository = getRepository(Reservation);
    const reservation = await reservationRepository.findOne({
      where: { id },
      relations: ['user']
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

    reservation.status = status as ReservationStatus;
    
    if (status === ReservationStatus.CONFIRMED) {
      reservation.confirmedAt = new Date();
      reservation.confirmedBy = user!.id;
    }

    await reservationRepository.save(reservation);

    logger.info('Reservation status updated by admin', {
      reservationId: reservation.id,
      adminId: user!.id,
      newStatus: status
    });

    res.json({
      success: true,
      data: { reservation }
    });
  } catch (error) {
    logger.error('Update reservation status error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to update reservation status',
        code: 'RESERVATION_STATUS_UPDATE_ERROR'
      }
    });
  }
};

export const getUsers = async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 20, search, role } = req.query;
    const userRepository = getRepository(User);

    const queryBuilder = userRepository.createQueryBuilder('user');

    if (role) {
      queryBuilder.andWhere('user.role = :role', { role });
    }

    if (search) {
      queryBuilder.andWhere(
        '(user.firstName LIKE :search OR user.lastName LIKE :search OR user.email LIKE :search)',
        { search: `%${search}%` }
      );
    }

    const [users, total] = await queryBuilder
      .orderBy('user.createdAt', 'DESC')
      .skip((Number(page) - 1) * Number(limit))
      .take(Number(limit))
      .getManyAndCount();

    res.json({
      success: true,
      data: {
        users,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / Number(limit))
        }
      }
    });
  } catch (error) {
    logger.error('Get users error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to get users',
        code: 'USERS_GET_ERROR'
      }
    });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { isActive, role } = req.body;

    const userRepository = getRepository(User);
    const user = await userRepository.findOne({ where: { id } });

    if (!user) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'User not found',
          code: 'USER_NOT_FOUND'
        }
      });
    }

    if (isActive !== undefined) {
      user.isActive = isActive;
    }

    if (role) {
      user.role = role as UserRole;
    }

    await userRepository.save(user);

    logger.info('User updated by admin', { userId: user.id, updates: { isActive, role } });

    res.json({
      success: true,
      data: { user }
    });
  } catch (error) {
    logger.error('Update user error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to update user',
        code: 'USER_UPDATE_ERROR'
      }
    });
  }
}; 