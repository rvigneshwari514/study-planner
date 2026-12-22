import { Router } from 'express';
import jwt from 'jsonwebtoken';
import Session from '../models/StudySession.js';

const router = Router();

router.use((req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch {
    res.status(401).json({ message: 'Please log in again' });
  }
});

// Only these fields can be set by the client, never "user"
const FIELDS = ['subject', 'topic', 'studyDate', 'duration', 'reminderTime', 'status'];
const pick = (body = {}) => Object.fromEntries(FIELDS.filter(f => f in body).map(f => [f, body[f]]));
const mine = req => ({ _id: req.params.id, user: req.userId });
const send = (res, doc) => doc ? res.json(doc) : res.status(404).json({ message: 'Session not found' });

router.get('/', async (req, res) =>
  res.json(await Session.find({ user: req.userId }).sort({ studyDate: 1, reminderTime: 1 })));
router.post('/', async (req, res) =>
  res.status(201).json(await Session.create({ ...pick(req.body), user: req.userId })));
router.get('/:id', async (req, res) => send(res, await Session.findOne(mine(req))));
router.put('/:id', async (req, res) => {
  const doc = await Session.findOne(mine(req));
  if (doc) await doc.set(pick(req.body)).save();
  send(res, doc);
});
router.delete('/:id', async (req, res) => send(res, await Session.findOneAndDelete(mine(req))));
export default router;
