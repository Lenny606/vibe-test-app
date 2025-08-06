import { Router } from 'express';
import authRoutes from './auth';
import reservationRoutes from './reservations';
import adminRoutes from './admin';
import equipmentRoutes from './equipment';
import instructorRoutes from './instructors';

const router = Router();

// Health check route
router.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// API routes
router.use('/auth', authRoutes);
router.use('/reservations', reservationRoutes);
router.use('/admin', adminRoutes);
router.use('/equipment', equipmentRoutes);
router.use('/instructors', instructorRoutes);

export default router; 