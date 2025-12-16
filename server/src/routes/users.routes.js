import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { admin } from '../middleware/admin.js';
import { User } from '../models/User.js';

const router = Router();

router.get('/', auth, admin, async (req, res) => {
  const users = await User.find({}, { name: 1, email: 1, role: 1, createdAt: 1 }).sort({ createdAt: -1 }).lean();
  res.json({ users });
});

export default router;
