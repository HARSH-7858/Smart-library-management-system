import http from './http.js';

export async function getBooks(q = '') {
  const { data } = await http.get('/api/books', { params: q ? { q } : undefined });
  return data.books;
}

export async function getBook(id) {
  const { data } = await http.get(`/api/books/${id}`);
  return data.book;
}

export async function createBook(payload) {
  const { data } = await http.post('/api/books', payload);
  return data.book;
}

export async function updateBook(id, payload) {
  const { data } = await http.put(`/api/books/${id}`, payload);
  return data.book;
}

export async function deleteBook(id) {
  const { data } = await http.delete(`/api/books/${id}`);
  return data;
}
