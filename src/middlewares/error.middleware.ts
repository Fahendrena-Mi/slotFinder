// src/middlewares/error.middleware.ts
import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors';
import config from '../config'; // Import config for NODE_ENV

/**
 * Global error handling middleware for Express.
 * Differentiates between operational and programming errors.
 */
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  // Default to 500 status code and generic message for unknown errors
  let statusCode = 500;
  let message = 'Something went wrong!';

  // Handle AppError (operational errors)
  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  } else {
    // For programming errors or unknown errors, log them
    console.error('UNCAUGHT_ERROR:', err);
  }

  // Send error response
  res.status(statusCode).json({
    status: 'error',
    message: message,
    // In development, send more error details
    ...(config.nodeEnv === 'development' && { stack: err.stack }),
  });
};

export default errorHandler;
