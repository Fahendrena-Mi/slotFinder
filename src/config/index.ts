// src/config/index.ts (Revised)
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env file
// The `path` option ensures dotenv looks in the root directory for .env
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

interface Config {
  port: number;
  nodeEnv: string;
  // Add other configuration variables here
}

const config: Config = {
  // Use process.env.PORT or default to 3000
  port: parseInt(process.env.PORT || '3000', 10),
  // Use process.env.NODE_ENV or default to 'development'
  nodeEnv: process.env.NODE_ENV || 'development',
};

export default config;
