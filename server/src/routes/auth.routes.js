import { Router } from 'express';
import { User } from '../models/User.js';
import { registerValidation, loginValidation } from '../utils/validators.js';
import { signJwt, setAuthCookie, clearAuthCookie } from '../utils/jwt.js';

const router = Router();

router.post('/register', registerValidation, async (req, res) => {
  const { name, email, password } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ error: 'Email already registered' });
  const user = await User.create({ name, email, password });
  const token = signJwt({ id: user._id, role: user.role });
  setAuthCookie(res, token);
  res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
});

router.post('/login', loginValidation, async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ error: 'Invalid credentials' });
  const ok = await user.comparePassword(password);
  if (!ok) return res.status(400).json({ error: 'Invalid credentials' });
  const token = signJwt({ id: user._id, role: user.role });
  setAuthCookie(res, token);
  res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
});

router.get('/me', async (req, res) => {
  // Me requires token but we also allow if cookie present
  const authHeader = req.headers.authorization || '';
  const tokenFromHeader = authHeader.startsWith('Bearer ') ? authHeader.substring(7) : null;
  const token = tokenFromHeader || req.cookies?.token;
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  const { default: jwt } = await import('jsonwebtoken');
  const { config } = await import('../config/env.js');
  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    const user = await User.findById(decoded.id).lean();
    if (!user) return res.status(401).json({ error: 'Unauthorized' });
    res.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (e) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
});

router.post('/logout', async (req, res) => {
  clearAuthCookie(res);
  res.json({ ok: true });
});

export default router;
