import mongoose from 'mongoose';

const issueSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
    issueDate: { type: Date, required: true },
    dueDate: { type: Date, required: true },
    returnDate: { type: Date },
    finePaid: { type: Number, default: 0 },
    status: { type: String, enum: ['issued', 'returned'], default: 'issued' }
  },
  { timestamps: true }
);

export const Issue = mongoose.model('Issue', issueSchema);
