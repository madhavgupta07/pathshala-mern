import mongoose from 'mongoose';

const progressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  completedLessons: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' }],
  quizAttempts: [{
    quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz' },
    score: Number,
    total: Number,
    answers: [{ questionId: mongoose.Schema.Types.ObjectId, selectedIndex: Number, correct: Boolean }],
    attemptedAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

export default mongoose.model('Progress', progressSchema);
