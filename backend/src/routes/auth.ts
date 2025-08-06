import { Router } from 'express';
import { body } from 'express-validator';
import { login, register, refreshToken } from '../controllers/authController';
import { validateRequest } from '../middleware/validation';

const router = Router();

// Login route
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  validateRequest
], login);

// Register route
router.post('/register', [
  body('firstName').trim().isLength({ min: 2, max: 100 }),
  body('lastName').trim().isLength({ min: 2, max: 100 }),
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('phone').trim().isLength({ min: 10, max: 20 }),
  validateRequest
], register);

// Refresh token route
router.post('/refresh', refreshToken);

export default router; 