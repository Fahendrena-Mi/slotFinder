// src/index.ts
import app from './app'; // Import the Express app
import config from './config'; // Import our configuration

const PORT = config.port;

async function startServer() {
  try {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT} in ${config.nodeEnv} mode.`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
