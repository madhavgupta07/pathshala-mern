import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  topicLabel: String,
  prompt: { type: String, required: true },
  options: { type: [String], required: true },
  correctIndex: { type: Number, required: true },
  explanation: { type: String, required: true }
}, { _id: true });

const quizSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
  description: String,
  stage: { type: String, enum: ['Prelims', 'Mains', 'Prelims & Mains'], default: 'Prelims' },
  difficulty: { type: String, enum: ['Easy', 'Moderate', 'Advanced'], default: 'Moderate' },
  questions: [questionSchema],
  published: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('Quiz', quizSchema);
