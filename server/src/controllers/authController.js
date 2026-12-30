import asyncHandler from 'express-async-handler';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const tokenFor = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const shape = user => ({ id: user._id, name: user.name, email: user.email, role: user.role });

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name?.trim() || !email?.trim() || !password || password.length < 8) {
    res.status(400); throw new Error('Enter your name, a valid email and a password of at least 8 characters.');
  }
  if (await User.findOne({ email: email.toLowerCase() })) { res.status(409); throw new Error('An account with this email already exists.'); }
  const user = await User.create({ name: name.trim(), email, passwordHash: await bcrypt.hash(password, 12) });
  res.status(201).json({ token: tokenFor(user._id), user: shape(user) });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email?.toLowerCase() }).select('+passwordHash');
  if (!user || !(await bcrypt.compare(password || '', user.passwordHash))) { res.status(401); throw new Error('Email or password is incorrect.'); }
  res.json({ token: tokenFor(user._id), user: shape(user) });
});

export const me = asyncHandler(async (req, res) => res.json({ user: shape(req.user) }));
