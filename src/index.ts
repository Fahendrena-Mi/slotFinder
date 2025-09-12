// src/index.ts
import app from './app'; // Import the Express app
import config from './config'; // Import our configuration
import { closeDatabase, initializeDatabase } from './config/database';

const PORT = config.port;

async function startServer() {
  try {
    await initializeDatabase();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT} in ${config.nodeEnv} mode.`);
      console.log('Press CTRL-C to stop');
    });

    process.on('SIGINT', async () => {
      console.log('Shutting down server...');
      await closeDatabase();
      process.exit(0);
    });

    process.on('SIGTERM', async () => {
      console.log('Shutting down server...');
      await closeDatabase();
      process.exit(0);
    });

  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();


