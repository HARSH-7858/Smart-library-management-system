import dayjs from 'dayjs';
import { config } from '../config/env.js';

export function computeFine(dueDate, returnedAt = new Date()) {
  const overdueDays = Math.max(0, dayjs(returnedAt).startOf('day').diff(dayjs(dueDate).startOf('day'), 'day'));
  return overdueDays * config.finePerDay;
}
