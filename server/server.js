import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import auth from './routes/auth.js';
import sessions from './routes/sessions.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use('/api/auth', auth);
app.use('/api/sessions', sessions);
app.use((err, req, res, next) => {
  if (err.code === 11000) return res.status(400).json({ message: 'Email already registered' });
  if (['ValidationError', 'CastError'].includes(err.name)) return res.status(400).json({ message: err.message });
  console.error(err);
  res.status(err.status || 500).json({ message: 'Something went wrong' });
});

await mongoose.connect(process.env.MONGO_URI);
app.listen(process.env.PORT || 5000, () => console.log('API running'));
export default app;
