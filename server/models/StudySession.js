import mongoose from 'mongoose';
export default mongoose.model('StudySession', new mongoose.Schema({
  subject: { type: String, required: true, trim: true },
  topic: { type: String, required: true, trim: true },
  studyDate: { type: Date, required: true },
  duration: { type: Number, required: true, min: [1, 'Duration must be greater than 0'] },
  reminderTime: { type: String, required: true, match: [/^([01]\d|2[0-3]):[0-5]\d$/, 'Use HH:MM'] },
  status: { type: String, enum: ['Pending', 'Completed'], default: 'Pending' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true }));
