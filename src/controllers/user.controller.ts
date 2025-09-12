// src/controllers/user.controller.ts
import { Request, Response } from 'express';
import { userService } from '../services/user.service';
import { NotFoundError, BadRequestError } from '../utils/errors'; // Import custom errors

class UserController {
  public getAllUsers = async (req: Request, res: Response): Promise<void> => {
    const users = await userService.findAllUsers(); // Simulate async operation
    res.status(200).json(users);
  };

  public getUserById = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const user = await userService.findUserById(id); // Simulate async operation

    if (!user) {
      throw new NotFoundError(`User with ID ${id} not found`); // Throw custom error
    }
    res.status(200).json(user);
  };

  public createUser = async (req: Request, res: Response): Promise<void> => {
    // Validation is now handled by the validate middleware,
    // so we can directly use the validated body
    const { name, email } = req.body;
    const newUser = await userService.createUser(name, email); // Simulate async operation
    res.status(201).json(newUser);
  };
}

export const userController = new UserController();
