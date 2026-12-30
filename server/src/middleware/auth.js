import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import asyncHandler from 'express-async-handler';

export const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    res.status(401); throw new Error('Please sign in to continue.');
  }
  try {
    const payload = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET);
    req.user = await User.findById(payload.id);
    if (!req.user) { res.status(401); throw new Error('Account not found.'); }
    next();
  } catch (error) {
    res.status(401); throw new Error('Your session is invalid or expired. Please sign in again.');
  }
});

export const requireAdmin = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    res.status(403); return next(new Error('Admin access is required for this action.'));
  }
  next();
};
