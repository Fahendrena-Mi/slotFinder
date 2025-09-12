// Import any test utilities or mocks here
import 'reflect-metadata';
import dotenv from 'dotenv';

// Load environment variables from .env.test
if (process.env.NODE_ENV === 'test') {
  dotenv.config({ path: '.env.test' });
} else {
  dotenv.config();
}

// Global test setup
global.afterEach(() => {
  // Clean up after each test
  jest.clearAllMocks();
});
