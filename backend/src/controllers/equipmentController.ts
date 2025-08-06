import { Request, Response } from 'express';
import { getRepository } from 'typeorm';
import { Equipment, EquipmentStatus } from '../models/Equipment';
import { logger } from '../utils/logger';

export const getEquipment = async (req: Request, res: Response) => {
  try {
    const { type, status, page = 1, limit = 20 } = req.query;
    const equipmentRepository = getRepository(Equipment);

    const queryBuilder = equipmentRepository.createQueryBuilder('equipment');

    if (type) {
      queryBuilder.andWhere('equipment.type = :type', { type });
    }

    if (status) {
      queryBuilder.andWhere('equipment.status = :status', { status });
    }

    const [equipment, total] = await queryBuilder
      .orderBy('equipment.createdAt', 'DESC')
      .skip((Number(page) - 1) * Number(limit))
      .take(Number(limit))
      .getManyAndCount();

    res.json({
      success: true,
      data: {
        equipment,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / Number(limit))
        }
      }
    });
  } catch (error) {
    logger.error('Get equipment error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to get equipment',
        code: 'EQUIPMENT_GET_ERROR'
      }
    });
  }
};

export const getEquipmentById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const equipmentRepository = getRepository(Equipment);

    const equipment = await equipmentRepository.findOne({ where: { id } });

    if (!equipment) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Equipment not found',
          code: 'EQUIPMENT_NOT_FOUND'
        }
      });
    }

    res.json({
      success: true,
      data: { equipment }
    });
  } catch (error) {
    logger.error('Get equipment by id error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to get equipment',
        code: 'EQUIPMENT_GET_ERROR'
      }
    });
  }
};

export const createEquipment = async (req: Request, res: Response) => {
  try {
    const equipmentData = req.body;
    const equipmentRepository = getRepository(Equipment);

    const equipment = equipmentRepository.create(equipmentData);
    await equipmentRepository.save(equipment);

    logger.info('Equipment created successfully', { equipmentId: equipment.id });

    res.status(201).json({
      success: true,
      data: { equipment }
    });
  } catch (error) {
    logger.error('Create equipment error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to create equipment',
        code: 'EQUIPMENT_CREATE_ERROR'
      }
    });
  }
};

export const updateEquipment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    const equipmentRepository = getRepository(Equipment);

    const equipment = await equipmentRepository.findOne({ where: { id } });

    if (!equipment) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Equipment not found',
          code: 'EQUIPMENT_NOT_FOUND'
        }
      });
    }

    Object.assign(equipment, updateData);
    await equipmentRepository.save(equipment);

    logger.info('Equipment updated successfully', { equipmentId: equipment.id });

    res.json({
      success: true,
      data: { equipment }
    });
  } catch (error) {
    logger.error('Update equipment error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to update equipment',
        code: 'EQUIPMENT_UPDATE_ERROR'
      }
    });
  }
};

export const deleteEquipment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const equipmentRepository = getRepository(Equipment);

    const equipment = await equipmentRepository.findOne({ where: { id } });

    if (!equipment) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Equipment not found',
          code: 'EQUIPMENT_NOT_FOUND'
        }
      });
    }

    await equipmentRepository.remove(equipment);

    logger.info('Equipment deleted successfully', { equipmentId: id });

    res.json({
      success: true,
      data: { message: 'Equipment deleted successfully' }
    });
  } catch (error) {
    logger.error('Delete equipment error:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to delete equipment',
        code: 'EQUIPMENT_DELETE_ERROR'
      }
    });
  }
}; 