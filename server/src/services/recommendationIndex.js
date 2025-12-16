import natural from 'natural';
import { Book } from '../models/Book.js';

let tfidf = new natural.TfIdf();
let docs = []; // { id, text }

function bookToText(book) {
  const parts = [book.title, book.author, ...(book.genres || []), book.description || ''];
  return parts.join(' ');
}

export async function buildRecommendationIndex() {
  tfidf = new natural.TfIdf();
  docs = [];
  const books = await Book.find({}).lean();
  books.forEach((b) => {
    const text = bookToText(b);
    tfidf.addDocument(text);
    docs.push({ id: b._id.toString(), text });
  });
}

export function addOrUpdateBookInIndex(book) {
  const id = book._id.toString();
  const text = bookToText(book);
  const idx = docs.findIndex((d) => d.id === id);
  if (idx >= 0) {
    docs[idx] = { id, text };
    // Rebuild is simpler to keep tfidf consistent
    // For small datasets this is fine
    // For larger datasets, maintain tfidf incrementally
    tfidf = new natural.TfIdf();
    docs.forEach((d) => tfidf.addDocument(d.text));
  } else {
    docs.push({ id, text });
    tfidf.addDocument(text);
  }
}

export function removeBookFromIndex(id) {
  const idx = docs.findIndex((d) => d.id === id);
  if (idx >= 0) {
    docs.splice(idx, 1);
    tfidf = new natural.TfIdf();
    docs.forEach((d) => tfidf.addDocument(d.text));
  }
}

export function searchByQuery(query, limit = 10) {
  if (!query || !docs.length) return [];
  const scores = [];
  docs.forEach((d, i) => {
    let score = 0;
    tfidf.tfidfs(query, (j, measure) => {
      if (i === j) score = measure;
    });
    if (score > 0) scores.push({ id: d.id, score });
  });
  return scores.sort((a, b) => b.score - a.score).slice(0, limit);
}

export function similarToBook(bookId, limit = 10) {
  const target = docs.find((d) => d.id === bookId);
  if (!target) return [];
  // Use cosine similarity over TF-IDF vectors for simplicity: approximate by tfidf.tfidfs on target.text
  const scores = [];
  docs.forEach((d, i) => {
    if (d.id === bookId) return;
    let score = 0;
    tfidf.tfidfs(target.text, (j, measure) => {
      if (i === j) score = measure;
    });
    if (score > 0) scores.push({ id: d.id, score });
  });
  return scores.sort((a, b) => b.score - a.score).slice(0, limit);
}
