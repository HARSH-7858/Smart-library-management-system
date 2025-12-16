import { config } from '../config/env.js';
import { searchByQuery, similarToBook } from './recommendationIndex.js';

export async function recommendByQuery(query, limit = 10) {
  return searchByQuery(query, limit);
}

export async function recommendSimilar(bookId, limit = 10) {
  return similarToBook(bookId, limit);
}
