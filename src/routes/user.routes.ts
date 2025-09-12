// src/routes/user.routes.ts (Revised)
import { Router } from 'express';
import { userController } from '../controllers/user.controller';
import validate from '../middlewares/validate.middleware';
import { createUserSchema, getUserByIdSchema } from '../validations/user.validation';
import asyncHandler from '../utils/asyncHandler'; // Import asyncHandler

const router = Router();

router.get('/', asyncHandler(userController.getAllUsers)); // Use asyncHandler
router.get(
  '/:id',
  validate({ params: getUserByIdSchema }),
  asyncHandler(userController.getUserById)
); // Use validate and asyncHandler
router.post('/', validate({ body: createUserSchema }), asyncHandler(userController.createUser)); // Use validate and asyncHandler

export default router;
