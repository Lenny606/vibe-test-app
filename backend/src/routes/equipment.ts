import { Router } from 'express';
import { body } from 'express-validator';
import {
  getEquipment,
  getEquipmentById,
  createEquipment,
  updateEquipment,
  deleteEquipment
} from '../controllers/equipmentController';
import { validateRequest } from '../middleware/validation';
import { authenticateToken, requireAdmin } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/', getEquipment);
router.get('/:id', getEquipmentById);

// Admin routes
router.post('/', [
  authenticateToken,
  requireAdmin,
  body('name').notEmpty(),
  body('type').isIn(['skis', 'boots', 'poles', 'helmet', 'goggles', 'jacket', 'pants']),
  body('brand').notEmpty(),
  body('model').notEmpty(),
  body('dailyRate').isFloat({ min: 0 }),
  validateRequest
], createEquipment);

router.put('/:id', [
  authenticateToken,
  requireAdmin,
  body('name').optional().notEmpty(),
  body('type').optional().isIn(['skis', 'boots', 'poles', 'helmet', 'goggles', 'jacket', 'pants']),
  body('brand').optional().notEmpty(),
  body('model').optional().notEmpty(),
  body('dailyRate').optional().isFloat({ min: 0 }),
  validateRequest
], updateEquipment);

router.delete('/:id', [authenticateToken, requireAdmin], deleteEquipment);

export default router; 