import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema({
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
  topic: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic', required: true },
  title: { type: String, required: true },
  slug: { type: String, required: true },
  subtitle: { type: String, default: '' },
  stage: { type: String, enum: ['Prelims', 'Mains', 'Prelims & Mains'], default: 'Prelims & Mains' },
  tags: { type: [String], default: [] },
  readingMinutes: { type: Number, default: 4 },
  order: { type: Number, default: 0 },
  sections: [{ heading: String, body: String }],
  keyFact: { value: String, label: String },
  checkQuestion: {
    prompt: String,
    options: [String],
    correctIndex: Number,
    explanation: String
  },
  published: { type: Boolean, default: true }
}, { timestamps: true });
lessonSchema.index({ topic: 1, order: 1 });
lessonSchema.index({ title: 'text', subtitle: 'text', 'sections.body': 'text', tags: 'text' });

export default mongoose.model('Lesson', lessonSchema);
