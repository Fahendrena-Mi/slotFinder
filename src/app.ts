// src/app.ts (Revised)
import express from 'express';
import apiRoutes from './routes'; // Import our consolidated routes
import errorHandler from './middlewares/error.middleware';
import { NotFoundError } from './utils/errors';
import { securityMiddleware } from './middlewares/security.middleware';

const app = express();

// Basic Express configuration
app.use(express.json()); // Enable JSON body parsing
app.use(express.urlencoded({ extended: true })); // Enable URL-encoded body parsing

// Apply security middleware
app.use(securityMiddleware);

// API routes
app.use('/api/v1', apiRoutes); // Mount all routes under /api/v1

// Catch-all for undefined routes - Should be *after* all specific routes
app.use((req, res, next) => {
  next(new NotFoundError(`Can't find ${req.originalUrl} on this server!`));
});

// Global error handler - MUST be the last middleware
app.use(errorHandler);

export default app;
