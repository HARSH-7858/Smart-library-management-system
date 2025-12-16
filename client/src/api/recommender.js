import http from './http.js';

export async function searchRecommend(query) {
  const { data } = await http.get('/api/recommend/search', { params: { q: query } });
  return data.results;
}

export async function similarBooks(bookId) {
  const { data } = await http.get(`/api/recommend/book/${bookId}`);
  return data.results;
}
