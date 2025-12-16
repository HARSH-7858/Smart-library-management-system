import http from './http.js';

export async function issueBook({ bookId, days, userId }) {
  const { data } = await http.post('/api/issues/issue', { bookId, days, userId });
  return data.issue;
}

export async function returnBook(issueId) {
  const { data } = await http.post('/api/issues/return', { issueId });
  return data;
}

export async function myIssues() {
  const { data } = await http.get('/api/issues/mine');
  return data.issues;
}

export async function allIssues() {
  const { data } = await http.get('/api/issues');
  return data.issues;
}
