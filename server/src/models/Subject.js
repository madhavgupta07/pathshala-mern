import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
  code: { type: String, default: '' },
  description: { type: String, default: '' },
  stage: { type: String, enum: ['Prelims', 'Mains', 'Prelims & Mains'], default: 'Prelims & Mains' },
  order: { type: Number, default: 0 },
  published: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('Subject', subjectSchema);
