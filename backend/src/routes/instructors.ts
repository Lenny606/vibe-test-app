import { Router } from 'express';
import { body } from 'express-validator';
import {
  getInstructors,
  getInstructorById,
  createInstructor,
  updateInstructor,
  deleteInstructor
} from '../controllers/instructorController';
import { validateRequest } from '../middleware/validation';
import { authenticateToken, requireAdmin } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/', getInstructors);
router.get('/:id', getInstructorById);

// Admin routes
router.post('/', [
  authenticateToken,
  requireAdmin,
  body('firstName').notEmpty(),
  body('lastName').notEmpty(),
  body('email').isEmail(),
  body('phone').notEmpty(),
  body('level').isIn(['beginner', 'intermediate', 'advanced', 'expert']),
  body('hourlyRate').isFloat({ min: 0 }),
  validateRequest
], createInstructor);

router.put('/:id', [
  authenticateToken,
  requireAdmin,
  body('firstName').optional().notEmpty(),
  body('lastName').optional().notEmpty(),
  body('email').optional().isEmail(),
  body('phone').optional().notEmpty(),
  body('level').optional().isIn(['beginner', 'intermediate', 'advanced', 'expert']),
  body('hourlyRate').optional().isFloat({ min: 0 }),
  validateRequest
], updateInstructor);

router.delete('/:id', [authenticateToken, requireAdmin], deleteInstructor);

export default router; 