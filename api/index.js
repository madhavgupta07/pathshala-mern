import app from '../server/src/app.js';
import { connectDB } from '../server/src/config/db.js';

let ready;
const ensureDB = () => {
  if (!ready) ready = connectDB().catch(err => { ready = null; throw err; });
  return ready;
};

export default async function handler(req, res) {
  try {
    await ensureDB();
    return await app(req, res);
  } catch (err) {
    console.error('API handler failed:', err);
    if (!res.headersSent) {
      return res.status(503).json({ message: 'Database unavailable.', detail: err.message });
    }
  }
}
