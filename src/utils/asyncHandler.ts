// src/utils/asyncHandler.ts
import { Request, Response, NextFunction } from 'express';

// Type definition for an async Express route handler
type AsyncHandler = (req: Request, res: Response, next: NextFunction) => Promise<any>;

/**
 * Wraps an asynchronous Express route handler to catch errors
 * and pass them to the Express error handling middleware.
 * @param fn The asynchronous Express route handler function.
 */
const asyncHandler = (fn: AsyncHandler) => (req: Request, res: Response, next: NextFunction) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;
