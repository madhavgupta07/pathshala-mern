import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { connectDB } from '../config/db.js';
import Subject from '../models/Subject.js';
import Topic from '../models/Topic.js';
import Lesson from '../models/Lesson.js';
import Quiz from '../models/Quiz.js';
import Progress from '../models/Progress.js';
import User from '../models/User.js';
import { bpscLibrary, mixedMocks, flattenLibrary } from './bpscLibrary.js';

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@pathshala.in';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@12345';

await connectDB();

// Content reseed resets progress references so learners always point to valid lessons.
await Promise.all([
  Subject.deleteMany({}),
  Topic.deleteMany({}),
  Lesson.deleteMany({}),
  Quiz.deleteMany({}),
  Progress.deleteMany({})
]);

const data = flattenLibrary(bpscLibrary);
const subjectDocs = await Subject.insertMany(data.subjects);
const subjectMap = new Map(subjectDocs.map(s => [s.slug, s._id]));

const topicDocs = await Topic.insertMany(data.topics.map(t => ({
  ...t,
  subject: subjectMap.get(t.subjectSlug),
  subjectSlug: undefined
})));
const topicMap = new Map(topicDocs.map(t => [`${t.subject}:${t.slug}`, t._id]));

await Lesson.insertMany(data.lessons.map(l => {
  const subject = subjectMap.get(l.subjectSlug);
  return {
    ...l,
    subject,
    topic: topicMap.get(`${subject}:${l.topicSlug}`),
    subjectSlug: undefined,
    topicSlug: undefined
  };
}));

await Quiz.insertMany([
  ...data.quizzes.map(q => ({ ...q, subject: q.subjectSlug ? subjectMap.get(q.subjectSlug) : undefined, subjectSlug: undefined })),
  ...mixedMocks
]);

const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
await User.findOneAndUpdate(
  { email: ADMIN_EMAIL.toLowerCase() },
  { $set: { name: 'Pathshala Admin', passwordHash, role: 'admin' } },
  { upsert: true, new: true }
);

const questionCount = [...data.quizzes, ...mixedMocks].reduce((sum, q) => sum + q.questions.length, 0);
console.log(`BPSC library seeded: ${subjectDocs.length} subjects, ${topicDocs.length} topics, ${data.lessons.length} lessons, ${data.quizzes.length + mixedMocks.length} quizzes (${questionCount} questions).`);
console.log(`Admin account ready: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);
await mongoose.disconnect();
