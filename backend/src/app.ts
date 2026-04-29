import cors from 'cors';
import express from 'express';
import authRoutes from './routes/authRoutes.js';

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use('/api', authRoutes);

export default app;
