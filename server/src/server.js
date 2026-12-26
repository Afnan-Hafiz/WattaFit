const app = require('./app');
const config = require('./config/env');
const prisma = require('./config/db');

const startServer = async () => {
  try {
    await prisma.$connect();
    console.log('[Database] Connected to PostgreSQL via Prisma');
  } catch (err) {
    console.warn('[Database] Could not connect on startup (configure DATABASE_URL in .env):', err.message);
  }

  app.listen(config.port, () => {
    console.log(`[Server] WattaFit API running on http://localhost:${config.port} (${config.nodeEnv})`);
  });
};

startServer();
