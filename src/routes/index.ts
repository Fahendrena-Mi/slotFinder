// src/routes/index.ts
import { Router } from 'express';
import userRoutes from './user.routes';

const router = Router();

// Health check route
router.get('/health', (req, res) => {
  res.status(200).json({ message: 'Server is healthy!' });
});

// Mount user routes
router.use('/users', userRoutes); // All routes in userRoutes will be prefixed with /api/v1/users

export default router;
