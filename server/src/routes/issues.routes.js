import { Router } from 'express';
import dayjs from 'dayjs';
import { auth } from '../middleware/auth.js';
import { admin } from '../middleware/admin.js';
import { Issue } from '../models/Issue.js';
import { Book } from '../models/Book.js';
import { issueValidation, returnValidation } from '../utils/validators.js';
import { computeFine } from '../utils/fines.js';
import { emitAvailabilityUpdated } from '../sockets/index.js';

const router = Router();

router.post('/issue', auth, issueValidation, async (req, res) => {
  const { bookId, days, userId: bodyUserId } = req.body;
  const userId = req.user.role === 'admin' && bodyUserId ? bodyUserId : req.user.id;
  const book = await Book.findById(bookId);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  if (book.availableCopies <= 0) return res.status(400).json({ error: 'No copies available' });

  const now = new Date();
  const due = dayjs(now).add(Number(days), 'day').toDate();
  const issue = await Issue.create({ userId, bookId, issueDate: now, dueDate: due, status: 'issued' });

  book.availableCopies -= 1;
  await book.save();
  emitAvailabilityUpdated(req.app, { bookId: book._id.toString(), availableCopies: book.availableCopies });

  res.status(201).json({ issue });
});

router.post('/return', auth, returnValidation, async (req, res) => {
  const { issueId } = req.body;
  const issue = await Issue.findById(issueId);
  if (!issue) return res.status(404).json({ error: 'Issue not found' });
  if (issue.status === 'returned') return res.status(400).json({ error: 'Already returned' });

  const now = new Date();
  issue.returnDate = now;
  const fine = computeFine(issue.dueDate, now);
  issue.finePaid = fine;
  issue.status = 'returned';
  await issue.save();

  const book = await Book.findById(issue.bookId);
  if (book) {
    book.availableCopies += 1;
    await book.save();
    emitAvailabilityUpdated(req.app, { bookId: book._id.toString(), availableCopies: book.availableCopies });
  }

  res.json({ issue, fine });
});

router.get('/mine', auth, async (req, res) => {
  const issues = await Issue.find({ userId: req.user.id }).sort({ createdAt: -1 }).lean();
  res.json({ issues });
});

router.get('/', auth, admin, async (req, res) => {
  const issues = await Issue.find({}).sort({ createdAt: -1 }).lean();
  res.json({ issues });
});

export default router;
