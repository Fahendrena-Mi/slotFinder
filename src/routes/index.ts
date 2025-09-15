// src/routes/index.ts
import { Router } from 'express';
import meetingRoutes from './meeting.routes';

const router = Router();

// Health check route
router.get('/health', (req, res) => {
  res.status(200).json({ message: 'Server is healthy!' });
});

// Mount meeting routes
router.use('/meetings', meetingRoutes); // All routes in meetingRoutes will be prefixed with /api/v1/meetings

export default router;
