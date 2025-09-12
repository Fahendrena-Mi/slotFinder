import { Repository } from 'typeorm';
import { AppDataSource } from '../config/database';
import { User, UserRole } from '../entities/user.entity';
import { logger } from '../utils/logger';
import * as bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

class UserService {
  private userRepository: Repository<User>;

  constructor() {
    this.userRepository = AppDataSource.getRepository(User);
  }

  /**
   * Find all users with pagination
   */
  public async findAllUsers(
    page: number = 1,
    limit: number = 10,
    role?: UserRole
  ): Promise<{ users: User[]; total: number }> {
    try {
      const [users, total] = await this.userRepository.findAndCount({
        where: role ? { role, isDeleted: false } : { isDeleted: false },
        skip: (page - 1) * limit,
        take: limit,
        order: { createdAt: 'DESC' },
      });

      return { users, total };
    } catch (error) {
      logger.error('Error finding all users:', error);
      throw new Error('Failed to retrieve users');
    }
  }

  /**
   * Find a user by ID
   */
  public async findUserById(id: string): Promise<User | null> {
    try {
      return await this.userRepository.findOne({
        where: { id, isDeleted: false },
      });
    } catch (error) {
      logger.error(`Error finding user with ID ${id}:`, error);
      throw new Error('Failed to find user');
    }
  }

  /**
   * Find a user by email
   */
  public async findUserByEmail(email: string): Promise<User | null> {
    try {
      return await this.userRepository.findOne({
        where: { email, isDeleted: false },
      });
    } catch (error) {
      logger.error(`Error finding user with email ${email}:`, error);
      throw new Error('Failed to find user by email');
    }
  }

  /**
   * Create a new user
   */
  public async createUser(
    email: string,
    password: string,
    firstName?: string,
    lastName?: string,
    role: UserRole = UserRole.USER
  ): Promise<User> {
    // Check if user already exists
    const existingUser = await this.findUserByEmail(email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    try {
      const user = new User();
      user.email = email;
      user.password = password; // Will be hashed by the entity's @BeforeInsert hook
      user.firstName = firstName;
      user.lastName = lastName;
      user.role = role;
      user.isEmailVerified = false;

      const savedUser = await this.userRepository.save(user);
      logger.info(`User created successfully: ${savedUser.id}`);

      return savedUser;
    } catch (error) {
      logger.error('Error creating user:', error);
      throw new Error('Failed to create user');
    }
  }

  /**
   * Update a user
   */
  public async updateUser(id: string, updates: Partial<User>): Promise<User | null> {
    try {
      const user = await this.findUserById(id);
      if (!user) {
        return null;
      }

      // Don't allow updating sensitive fields directly
      const { password, email, role, ...safeUpdates } = updates;

      Object.assign(user, safeUpdates);
      const updatedUser = await this.userRepository.save(user);

      logger.info(`User updated: ${id}`);
      return updatedUser;
    } catch (error) {
      logger.error(`Error updating user ${id}:`, error);
      throw new Error('Failed to update user');
    }
  }

  /**
   * Delete a user (soft delete)
   */
  public async deleteUser(id: string): Promise<boolean> {
    try {
      const result = await this.userRepository.update({ id }, { isDeleted: true });

      if (result.affected && result.affected > 0) {
        logger.info(`User soft-deleted: ${id}`);
        return true;
      }
      return false;
    } catch (error) {
      logger.error(`Error deleting user ${id}:`, error);
      throw new Error('Failed to delete user');
    }
  }

  /**
   * Verify user's password
   */
  public async verifyPassword(user: User, password: string): Promise<boolean> {
    return user.validatePassword(password);
  }

  /**
   * Generate password reset token
   */
  public async generatePasswordResetToken(email: string): Promise<string | null> {
    const user = await this.findUserByEmail(email);
    if (!user) {
      return null;
    }

    const token = uuidv4();
    const expires = new Date();
    expires.setHours(expires.getHours() + 1); // Token expires in 1 hour

    user.passwordResetToken = token;
    user.passwordResetExpires = expires;

    await this.userRepository.save(user);
    return token;
  }

  /**
   * Reset password using token
   */
  public async resetPassword(token: string, newPassword: string): Promise<boolean> {
    const user = await this.userRepository.findOne({
      where: {
        passwordResetToken: token,
        passwordResetExpires: { $gt: new Date() } as any,
      },
    });

    if (!user) {
      return false;
    }

    user.password = newPassword;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;

    await this.userRepository.save(user);
    return true;
  }

  /**
   * Verify user's email
   */
  public async verifyEmail(user: User): Promise<void> {
    user.isEmailVerified = true;
    await this.userRepository.save(user);
    logger.info(`Email verified for user: ${user.id}`);
  }
}

export const userService = new UserService();
