import { Entity, Column, BeforeInsert, BeforeUpdate } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { BaseEntity } from './base.entity';
import { IsEmail, IsNotEmpty, MinLength, MaxLength, IsOptional, IsEnum } from 'class-validator';
import { Exclude } from 'class-transformer';

export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
}

@Entity('users')
export class User extends BaseEntity {
  @Column({ unique: true })
  @IsEmail({}, { message: 'Please provide a valid email' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;

  @Column()
  @Exclude({ toPlainOnly: true })
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(8, { message: 'Password must be at least 8 characters long' })
  @MaxLength(100, { message: 'Password cannot be longer than 100 characters' })
  password: string;

  @Column({ nullable: true })
  @IsOptional()
  @MaxLength(100, { message: 'First name cannot be longer than 100 characters' })
  firstName?: string;

  @Column({ nullable: true })
  @IsOptional()
  @MaxLength(100, { message: 'Last name cannot be longer than 100 characters' })
  lastName?: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.USER,
  })
  @IsEnum(UserRole, { message: 'Invalid role' })
  role: UserRole;

  @Column({ default: false })
  isEmailVerified: boolean;

  @Column({ nullable: true })
  @Exclude({ toPlainOnly: true })
  passwordResetToken?: string;

  @Column({ type: 'timestamptz', nullable: true })
  @Exclude({ toPlainOnly: true })
  passwordResetExpires?: Date;

  @Column('text', { array: true, default: '{}' })
  @Exclude({ toPlainOnly: true })
  refreshTokens: string[];

  // Hash password before saving to database
  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    if (this.password) {
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);
    }
  }

  // Method to validate password
  async validatePassword(password: string): Promise<boolean> {
    return bcrypt.compare(password, this.password);
  }

  // Method to generate JWT token
  generateAuthToken(): string {
    // This is just a placeholder. The actual JWT implementation should be in a service
    // and use a proper JWT library like jsonwebtoken
    return 'token';
  }

  // Method to get user's full name
  get fullName(): string {
    return `${this.firstName || ''} ${this.lastName || ''}`.trim();
  }

  // Override the logChange method to exclude sensitive data
  protected logChange(action: string, data: any = {}) {
    super.logChange(action, {
      ...data,
      email: this.email,
      role: this.role,
      isEmailVerified: this.isEmailVerified,
    });
  }
}
