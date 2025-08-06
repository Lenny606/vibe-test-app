import { Router } from 'express';
import { body } from 'express-validator';
import {
  getAllReservations,
  getReservationById,
  updateReservationStatus,
  getDashboardStats,
  getUsers,
  updateUser
} from '../controllers/adminController';
import { validateRequest } from '../middleware/validation';
import { authenticateToken, requireAdmin } from '../middleware/auth';

const router = Router();

// All routes require admin authentication
router.use(authenticateToken, requireAdmin);

// Dashboard stats
router.get('/dashboard', getDashboardStats);

// Get all reservations with filtering
router.get('/reservations', getAllReservations);

// Get specific reservation
router.get('/reservations/:id', getReservationById);

// Update reservation status
router.put('/reservations/:id/status', [
  body('status').isIn(['pending', 'confirmed', 'cancelled', 'completed']),
  validateRequest
], updateReservationStatus);

// Get all users
router.get('/users', getUsers);

// Update user
router.put('/users/:id', [
  body('isActive').optional().isBoolean(),
  body('role').optional().isIn(['admin', 'customer']),
  validateRequest
], updateUser);

export default router; 