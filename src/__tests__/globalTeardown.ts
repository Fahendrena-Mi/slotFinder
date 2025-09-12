import { AppDataSource } from '../config/database';
import { logger } from '../utils/logger';

// This runs once after all tests are done
export default async function globalTeardown() {
  try {
    logger.info('Running global teardown for tests');

    // Close the database connection
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
      logger.info('Test database connection closed');
    }
  } catch (error) {
    logger.error('Error during global teardown:', error);
  } finally {
    // Ensure the process exits
    process.exit(0);
  }
}
