import app from '../src/app.js';
import { connectDB } from '../src/config/db.js';

let ready;
const ensureDB = () => {
  if (!ready) ready = connectDB().catch(err => { ready = null; throw err; });
  return ready;
};

export default async function handler(req, res) {
  await ensureDB();
  return app(req, res);
}
