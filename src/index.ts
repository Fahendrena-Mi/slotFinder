// src/index.ts
import app from './app'; // Import the Express app
import config from './config'; // Import our configuration

const PORT = config.port;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} in ${config.nodeEnv} mode.`);
  console.log('Press CTRL-C to stop');
});
