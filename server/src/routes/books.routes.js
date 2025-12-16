import { Router } from 'express';
import { Book } from '../models/Book.js';
import { auth } from '../middleware/auth.js';
import { admin } from '../middleware/admin.js';
import { bookCreateValidation, bookUpdateValidation } from '../utils/validators.js';
import { addOrUpdateBookInIndex, removeBookFromIndex } from '../services/recommendationIndex.js';
import { emitAvailabilityUpdated } from '../sockets/index.js';

const router = Router();

router.get('/', async (req, res) => {
  const { q } = req.query;
  const filter = q
    ? { $or: [ { title: new RegExp(q, 'i') }, { author: new RegExp(q, 'i') }, { genres: { $in: [new RegExp(q, 'i')] } } ] }
    : {};
  const books = await Book.find(filter).sort({ createdAt: -1 }).lean();
  res.json({ books });
});

router.get('/:id', async (req, res) => {
  const book = await Book.findById(req.params.id).lean();
  if (!book) return res.status(404).json({ error: 'Not found' });
  res.json({ book });
});

router.post('/', auth, admin, bookCreateValidation, async (req, res) => {
  const { title, author, description, genres = [], isbn, totalCopies } = req.body;
  const exists = await Book.findOne({ isbn });
  if (exists) return res.status(400).json({ error: 'ISBN already exists' });
  const book = await Book.create({ title, author, description, genres, isbn, totalCopies, availableCopies: totalCopies });
  addOrUpdateBookInIndex(book);
  res.status(201).json({ book });
});

router.put('/:id', auth, admin, bookUpdateValidation, async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ error: 'Not found' });
  const prevAvailable = book.availableCopies;
  const prevTotal = book.totalCopies;
  const updates = req.body;

  if (typeof updates.totalCopies === 'number' && typeof updates.availableCopies !== 'number') {
    const delta = updates.totalCopies - prevTotal;
    updates.availableCopies = Math.max(0, Math.min(updates.totalCopies, book.availableCopies + delta));
  }

  Object.assign(book, updates);
  await book.save();
  addOrUpdateBookInIndex(book);

  if (book.availableCopies !== prevAvailable) {
    emitAvailabilityUpdated(req.app, { bookId: book._id.toString(), availableCopies: book.availableCopies });
  }

  res.json({ book });
});

router.delete('/:id', auth, admin, async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) return res.status(404).json({ error: 'Not found' });
  removeBookFromIndex(book._id.toString());
  res.json({ ok: true });
});

export default router;
