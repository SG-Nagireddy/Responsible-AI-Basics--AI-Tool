import 'express-async-errors';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

import { config } from './config/environment';
import { connectDatabase } from './config/database';
import { logger } from './utils/logger';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';

// Import routes
import profileRoutes from './routes/profileRoutes';
import careerRoutes from './routes/careerRoutes';
import jobsRoutes from './routes/jobsRoutes';
import { roadmapRouter, chatRouter, interviewRouter } from './routes/otherRoutes';

const app = express();

// Middleware
app.use(helmet());
app.use(cors({
  origin: config.ALLOWED_ORIGINS,
  credentials: true,
}));

// Logging
const morganFormat = process.env.NODE_ENV === 'production' ? 'combined' : 'dev';
app.use(morgan(morganFormat));

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Rate limiter
const limiter = rateLimit({
  windowMs: config.RATE_LIMIT_WINDOW_MS,
  max: config.RATE_LIMIT_MAX_REQUESTS,
  message: 'Too many requests, please try again later.',
});
app.use('/api/', limiter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/profile', profileRoutes);
app.use('/api/career', careerRoutes);
app.use('/api/jobs', jobsRoutes);
app.use('/api/roadmap', roadmapRouter);
app.use('/api/chat', chatRouter);
app.use('/api/interview', interviewRouter);

// 404 Handler
app.use(notFoundHandler);

// Error Handler (must be last)
app.use(errorHandler);

// Start Server
const start = async (): Promise<void> => {
  try {
    // Try to connect to MongoDB (optional, will use mock data if unavailable)
    try {
      await connectDatabase();
    } catch (dbError) {
      logger.warn('MongoDB connection failed. Running in mock data mode.');
      logger.warn('Database features will use fallback mock data.');
    }

    // Start server
    app.listen(config.PORT, () => {
      logger.info(`Server running on http://localhost:${config.PORT}`);
      logger.info(`Environment: ${config.NODE_ENV}`);
      logger.info(`API Documentation: http://localhost:${config.PORT}/api/docs`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Handle graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM signal received: closing HTTP server');
  process.exit(0);
});

process.on('SIGINT', () => {
  logger.info('SIGINT signal received: closing HTTP server');
  process.exit(0);
});

// Start the server
start().catch(error => {
  logger.error('Fatal error:', error);
  process.exit(1);
});

export default app;
