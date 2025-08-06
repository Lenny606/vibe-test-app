import { Request, Response } from 'express';
import { getRepository } from 'typeorm';
import { Instructor, InstructorStatus } from '../models/Instructor';
import { logger } from '../utils/logger';

export const getInstructors = async (req: Request, res: Response) => {
  try {
    const { level, status, page = 1, limit = 20 } = req.query;
    const instructorRepository = getRepository(Instructor);

    const queryBuilder = instructorRepository.createQueryBuilder('instructor');

    if (level) {
      queryBuilder.andWhere('instructor.level = :level', { level });
    }

    if (status) {
      queryBuilder.andWhere('instructor.status = :status', { status });
    }

    const [instructors, total] = await queryBuilder
      .orderBy('instructor.createdAt', 'DESC')
      .skip((Number(page) - 1) * Number(limit))
      .take(Number(limit))
      .getManyAndCount();

    res.json({
      success: true,
      data: {
        instructors,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / Number(limit))
        }
      }
    });
  } catch (error) {
    logger.error('Get instructors error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to get instructors',
        code: 'INSTRUCTORS_GET_ERROR'
      }
    });
  }
};

export const getInstructorById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const instructorRepository = getRepository(Instructor);

    const instructor = await instructorRepository.findOne({ where: { id } });

    if (!instructor) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Instructor not found',
          code: 'INSTRUCTOR_NOT_FOUND'
        }
      });
    }

    res.json({
      success: true,
      data: { instructor }
    });
  } catch (error) {
    logger.error('Get instructor by id error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to get instructor',
        code: 'INSTRUCTOR_GET_ERROR'
      }
    });
  }
};

export const createInstructor = async (req: Request, res: Response) => {
  try {
    const instructorData = req.body;
    const instructorRepository = getRepository(Instructor);

    const instructor = instructorRepository.create(instructorData);
    await instructorRepository.save(instructor);

    logger.info('Instructor created successfully', { instructorId: instructor.id });

    res.status(201).json({
      success: true,
      data: { instructor }
    });
  } catch (error) {
    logger.error('Create instructor error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to create instructor',
        code: 'INSTRUCTOR_CREATE_ERROR'
      }
    });
  }
};

export const updateInstructor = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    const instructorRepository = getRepository(Instructor);

    const instructor = await instructorRepository.findOne({ where: { id } });

    if (!instructor) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Instructor not found',
          code: 'INSTRUCTOR_NOT_FOUND'
        }
      });
    }

    Object.assign(instructor, updateData);
    await instructorRepository.save(instructor);

    logger.info('Instructor updated successfully', { instructorId: instructor.id });

    res.json({
      success: true,
      data: { instructor }
    });
  } catch (error) {
    logger.error('Update instructor error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to update instructor',
        code: 'INSTRUCTOR_UPDATE_ERROR'
      }
    });
  }
};

export const deleteInstructor = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const instructorRepository = getRepository(Instructor);

    const instructor = await instructorRepository.findOne({ where: { id } });

    if (!instructor) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Instructor not found',
          code: 'INSTRUCTOR_NOT_FOUND'
        }
      });
    }

    await instructorRepository.remove(instructor);

    logger.info('Instructor deleted successfully', { instructorId: id });

    res.json({
      success: true,
      data: { message: 'Instructor deleted successfully' }
    });
  } catch (error) {
    logger.error('Delete instructor error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to delete instructor',
        code: 'INSTRUCTOR_DELETE_ERROR'
      }
    });
  }
}; 