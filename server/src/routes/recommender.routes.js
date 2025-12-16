import { Router } from 'express';
import { recommendByQuery, recommendSimilar } from '../services/aiRecommender.js';
import { Book } from '../models/Book.js';

const router = Router();

router.get('/search', async (req, res) => {
  const q = (req.query.q || '').toString();
  const results = await recommendByQuery(q, 10);
  const ids = results.map((r) => r.id);
  const books = await Book.find({ _id: { $in: ids } }).lean();
  const byId = new Map(books.map((b) => [b._id.toString(), b]));
  res.json({ results: results.map((r) => ({ score: r.score, book: byId.get(r.id) })).filter((x) => x.book) });
});

router.get('/book/:id', async (req, res) => {
  const { id } = req.params;
  const results = await recommendSimilar(id, 10);
  const ids = results.map((r) => r.id);
  const books = await Book.find({ _id: { $in: ids } }).lean();
  const byId = new Map(books.map((b) => [b._id.toString(), b]));
  res.json({ results: results.map((r) => ({ score: r.score, book: byId.get(r.id) })).filter((x) => x.book) });
});

export default router;
