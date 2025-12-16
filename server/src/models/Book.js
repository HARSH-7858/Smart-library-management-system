import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    genres: { type: [String], default: [] },
    isbn: { type: String, required: true, unique: true, trim: true },
    totalCopies: { type: Number, required: true, min: 0 },
    availableCopies: { type: Number, required: true, min: 0 },
    coverImage: { type: String, default: '' }
  },
  { timestamps: true }
);

export const Book = mongoose.model('Book', bookSchema);
