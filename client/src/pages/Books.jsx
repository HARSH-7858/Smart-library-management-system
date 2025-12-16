import { useEffect, useMemo, useState } from 'react';
import { io } from 'socket.io-client';
import { getBooks } from '../api/books.js';
import { issueBook, returnBook, myIssues } from '../api/issues.js';
import BookCard from '../components/BookCard.jsx';

const AVAILABILITY_EVENT = 'availabilityUpdated';

export default function Books() {
  const [books, setBooks] = useState([]);
  const [q, setQ] = useState('');
  const [myIssued, setMyIssued] = useState([]); // active issues

  const issuedByBook = useMemo(() => {
    const map = new Map();
    myIssued.forEach((i) => { if (i.status === 'issued') map.set(i.bookId, i); });
    return map;
  }, [myIssued]);

  async function loadBooks() {
    const list = await getBooks(q);
    setBooks(list);
  }

  async function loadMyIssues() {
    try { setMyIssued(await myIssues()); } catch {}
  }

  useEffect(() => { loadBooks(); }, [q]);
  useEffect(() => { loadMyIssues(); }, []);

  useEffect(() => {
    const socket = io(import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000');
    socket.on(AVAILABILITY_EVENT, ({ bookId, availableCopies }) => {
      setBooks((prev) => prev.map((b) => (b._id === bookId ? { ...b, availableCopies } : b)));
    });
    return () => socket.close();
  }, []);

  async function onIssue(book) {
    const days = 14;
    await issueBook({ bookId: book._id, days });
    await Promise.all([loadBooks(), loadMyIssues()]);
  }

  async function onReturn(book) {
    const issue = issuedByBook.get(book._id);
    if (!issue) return;
    await returnBook(issue._id);
    await Promise.all([loadBooks(), loadMyIssues()]);
  }

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <h1 className="gradient-text" style={{ fontSize: '2.5rem' }}>📚 Book Collection</h1>
        <div className="badge" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff', fontSize: '1rem', padding: '0.5rem 1rem' }}>
          {books.length} books
        </div>
      </div>
      
      <div className="card glass" style={{ marginBottom: '2rem', padding: '1rem' }}>
        <div style={{ position: 'relative' }}>
          <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', fontSize: '1.25rem' }}>🔍</span>
          <input 
            placeholder="Search by title, author, or genre..." 
            value={q} 
            onChange={(e) => setQ(e.target.value)}
            style={{ paddingLeft: '3rem', fontSize: '1rem' }}
          />
        </div>
      </div>
      
      {books.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📖</div>
          <h3 style={{ color: 'var(--gray)', marginBottom: '0.5rem' }}>No books found</h3>
          <p style={{ color: 'var(--gray)' }}>Try a different search term</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {books.map((b) => (
            <BookCard key={b._id} book={b} issued={issuedByBook.has(b._id)} onIssue={onIssue} onReturn={onReturn} />
          ))}
        </div>
      )}
    </div>
  );
}
