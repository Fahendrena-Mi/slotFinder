// src/middlewares/validate.middleware.ts
import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import { BadRequestError } from '../utils/errors';

// Defines the structure of validation schemas
interface ValidationSchema {
  body?: Joi.ObjectSchema;
  query?: Joi.ObjectSchema;
  params?: Joi.ObjectSchema;
}

/**
 * Middleware to validate request data (params, query, body) against Joi schemas.
 * Throws a BadRequestError if validation fails.
 * @param schema The Joi schema for validation.
 */
const validate =
  (schema: ValidationSchema) => (req: Request, res: Response, next: NextFunction) => {
    // Validate each part of the request
    const validationOptions = { abortEarly: false, allowUnknown: true, stripUnknown: true };
    const errors: { [key: string]: string } = {};

    if (schema.params) {
      const { error } = schema.params.validate(req.params, validationOptions);
      if (error) {
        errors.params = error.details.map(detail => detail.message).join(', ');
      }
    }

    if (schema.query) {
      const { error } = schema.query.validate(req.query, validationOptions);
      if (error) {
        errors.query = error.details.map(detail => detail.message).join(', ');
      }
    }

    if (schema.body) {
      const { error } = schema.body.validate(req.body, validationOptions);
      if (error) {
        errors.body = error.details.map(detail => detail.message).join(', ');
      }
    }

    if (Object.keys(errors).length > 0) {
      throw new BadRequestError(`Validation error: ${JSON.stringify(errors)}`);
    }

    next();
  };

export default validate;
