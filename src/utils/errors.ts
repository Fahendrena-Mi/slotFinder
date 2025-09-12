// src/utils/errors.ts

/**
 * Base custom error class for application-specific errors.
 * All custom operational errors should extend this.
 */
export class AppError extends Error {
  public statusCode: number;
  public isOperational: boolean;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true; // Indicates errors that can be handled gracefully
    Error.captureStackTrace(this, this.constructor); // Captures stack trace
  }
}

/**
 * Specific error for bad requests (e.g., invalid input).
 */
export class BadRequestError extends AppError {
  constructor(message = 'Bad Request') {
    super(message, 400);
  }
}

/**
 * Specific error for unauthorized access.
 */
export class UnauthorizedError extends AppError {
  constructor(message = 'Unauthorized') {
    super(message, 401);
  }
}

/**
 * Specific error for forbidden access.
 */
export class ForbiddenError extends AppError {
  constructor(message = 'Forbidden') {
    super(message, 403);
  }
}

/**
 * Specific error for resources not found.
 */
export class NotFoundError extends AppError {
  constructor(message = 'Not Found') {
    super(message, 404);
  }
}

/**
 * Specific error for conflicts (e.g., duplicate resource).
 */
export class ConflictError extends AppError {
  constructor(message = 'Conflict') {
    super(message, 409);
  }
}
