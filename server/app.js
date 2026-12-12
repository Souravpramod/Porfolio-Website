import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { fileURLToPath } from 'node:url';
import { config } from './config/env.js';
import { connectDB } from './config/db.js';
import portfolioRoutes from './routes/portfolioRoutes.js';
import { notFoundHandler, errorHandler } from './middleware/errorMiddleware.js';

const app = express();

app.set('trust proxy', 1);
app.use(helmet());
app.use(
  cors({
    origin: config.clientOrigin,
    methods: ['GET', 'POST'],
  })
);
app.use(express.json({ limit: '16kb' }));
if (config.env !== 'test') app.use(morgan('dev'));

app.get('/api/health', (req, res) =>
  res.json({ success: true, data: { status: 'ok', uptime: process.uptime() } })
);
app.use('/api', portfolioRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

async function start() {
  try {
    await connectDB();
    app.listen(config.port, '0.0.0.0', () => {
    console.log(`[server] running on port ${config.port} (${config.env})`);
  });
  } catch (err) {
    console.error('[server] failed to start:', err.message);
    process.exit(1);
  }
}

// Only auto-start when run directly (keeps app importable for tests)
const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  start();
}

export default app;
