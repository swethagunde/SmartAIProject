import './config/loadEnv.js';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { connectDB } from './config/db.js';
import { aiStatus } from './services/aiService.js';
import api from './routes/api.js';
import { notFound, errorHandler } from './middleware/errors.js';

const app = express();
app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 250, standardHeaders: true, legacyHeaders: false }));
const databaseConnected = () => mongoose.connection.readyState === 1;

app.get('/api/health', (req, res) => res.json({
  status: 'ok',
  database: databaseConnected() ? 'connected' : 'disconnected',
  ai: aiStatus()
}));
app.use('/api', (req, res, next) => {
  if (req.path === '/ai/chat') return next();
  connectDB()
    .then(() => next())
    .catch(error => {
      console.error(`Database connection failed: ${error.message}`);
      res.status(503).json({
        message: 'SmartProject AI cannot reach MongoDB. Check MONGO_URI and the MongoDB Atlas IP Access List, then try again.'
      });
    });
});
app.use('/api', api);
app.use(notFound);
app.use(errorHandler);
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`SmartProject AI API listening on port ${port}`));
connectDB().catch(err => console.error(`Database connection failed: ${err.message}`));
