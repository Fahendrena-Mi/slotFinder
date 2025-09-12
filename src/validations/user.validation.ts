// src/validations/user.validation.ts
import Joi from 'joi';

const createUserSchema = Joi.object({
  name: Joi.string().min(3).max(50).required(),
  email: Joi.string().email().required(),
});

const getUserByIdSchema = Joi.object({
  id: Joi.string().pattern(/^\d+$/).required(), // Expects a string containing only digits
  //id: Joi.string().guid({ version: 'uuidv4' }).required(), // Assuming UUIDs for IDs later
});

const updateUserSchema = Joi.object({
  name: Joi.string().min(3).max(50),
  email: Joi.string().email(),
}).min(1); // At least one field is required for update

export { createUserSchema, getUserByIdSchema, updateUserSchema };
