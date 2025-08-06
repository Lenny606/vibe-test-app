import { Router } from 'express';
import { body } from 'express-validator';
import {
  createReservation,
  getReservations,
  getReservationById,
  updateReservation,
  cancelReservation
} from '../controllers/reservationController';
import { validateRequest } from '../middleware/validation';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// Create reservation (public route)
router.post('/', [
  body('type').isIn(['ski_rental', 'ski_school']),
  body('reservationDate').isISO8601(),
  body('startTime').matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/),
  body('endTime').matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/),
  body('totalPrice').isFloat({ min: 0 }),
  validateRequest
], createReservation);

// Get user's reservations (authenticated)
router.get('/', authenticateToken, getReservations);

// Get specific reservation (authenticated)
router.get('/:id', authenticateToken, getReservationById);

// Update reservation (authenticated)
router.put('/:id', [
  authenticateToken,
  body('status').optional().isIn(['pending', 'confirmed', 'cancelled', 'completed']),
  body('notes').optional().isString(),
  validateRequest
], updateReservation);

// Cancel reservation (authenticated)
router.delete('/:id', authenticateToken, cancelReservation);

export default router; 