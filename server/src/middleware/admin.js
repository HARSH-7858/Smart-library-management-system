import { ROLES } from '../constants.js';

export function admin(req, res, next) {
  if (req.user?.role !== ROLES.ADMIN) return res.status(403).json({ error: 'Forbidden' });
  next();
}
