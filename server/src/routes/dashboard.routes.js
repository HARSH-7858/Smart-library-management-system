import { Router } from 'express';
import { auth } from '../middleware/auth.js';
import { admin } from '../middleware/admin.js';
import { Book } from '../models/Book.js';
import { Issue } from '../models/Issue.js';

const router = Router();

router.get('/summary', auth, async (req, res) => {
  const [totalBooks, totalUsersIssued, issuedCount, overdueCount, popular] = await Promise.all([
    Book.countDocuments({}),
    Issue.distinct('userId', { status: 'issued' }).then((x) => x.length),
    Issue.countDocuments({ status: 'issued' }),
    Issue.countDocuments({ status: 'issued', dueDate: { $lt: new Date() } }),
    Issue.aggregate([
      { $group: { _id: '$bookId', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
      { $lookup: { from: 'books', localField: '_id', foreignField: '_id', as: 'book' } },
      { $unwind: '$book' },
      { $project: { _id: 0, bookId: '$_id', count: 1, title: '$book.title', author: '$book.author' } }
    ])
  ]);

  res.json({ summary: { totalBooks, issuedCount, overdueCount, totalUsersIssued, popular } });
});

export default router;
