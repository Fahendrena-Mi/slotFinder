import { AppDataSource } from '../config/database';
import { logger } from '../utils/logger';

// This runs once before all tests
export default async function globalSetup() {
  try {
    logger.info('Running global setup for tests');

    // Initialize the database connection
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
      logger.info('Test database connected');

      // Run migrations for test database
      await AppDataSource.runMigrations();
      logger.info('Test database migrations completed');
    }
  } catch (error) {
    logger.error('Error during global setup:', error);
    process.exit(1);
  }
}
