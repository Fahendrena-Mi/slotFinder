import { BeforeInsert, BeforeUpdate, Column, PrimaryGeneratedColumn } from 'typeorm';
import { logger } from '../utils/logger';

export abstract class BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  updatedAt: Date;

  @BeforeInsert()
  updateDateCreation() {
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  @BeforeUpdate()
  updateDateUpdate() {
    this.updatedAt = new Date();
  }

  // Soft delete column
  @Column({ default: false })
  isDeleted: boolean;

  // Method to log entity changes
  protected logChange(action: string, data: any = {}) {
    logger.info(`Entity ${this.constructor.name} ${action}`, {
      entity: this.constructor.name,
      entityId: this.id,
      action,
      ...data,
    });
  }
}
