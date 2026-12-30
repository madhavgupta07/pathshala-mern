import mongoose from 'mongoose';

const topicSchema = new mongoose.Schema({
  subject: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
  title: { type: String, required: true },
  slug: { type: String, required: true },
  description: { type: String, default: '' },
  stage: { type: String, enum: ['Prelims', 'Mains', 'Prelims & Mains'], default: 'Prelims & Mains' },
  order: { type: Number, default: 0 },
  published: { type: Boolean, default: true }
}, { timestamps: true });
topicSchema.index({ subject: 1, slug: 1 }, { unique: true });

export default mongoose.model('Topic', topicSchema);
