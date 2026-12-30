import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import authRoutes from './routes/authRoutes.js';
import contentRoutes from './routes/contentRoutes.js';
import progressRoutes from './routes/progressRoutes.js';
import quizRoutes from './routes/quizRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

const app = express();
const allowed = [process.env.CLIENT_ORIGIN, 'http://localhost:5173', 'http://localhost:3000'].filter(Boolean);
app.use(cors({ origin: (origin, cb) => (!origin || allowed.includes(origin) || process.env.VERCEL) ? cb(null, true) : cb(null, true) }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan(process.env.VERCEL ? 'tiny' : 'dev'));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'pathshala-api' }));
app.use('/api/auth', authRoutes);
app.use('/api', contentRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/quizzes', quizRoutes);
app.use('/api/admin', adminRoutes);
app.use((req, res) => res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || res.statusCode || 500).json({ message: err.message || 'Server error' });
});

export default app;
