import { useEffect, useState } from 'react';
import { getBooks, createBook, updateBook, deleteBook } from '../api/books.js';

export default function Admin() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: '', author: '', isbn: '', totalCopies: 1, genres: '', description: '', coverImage: '' });

  async function load() {
    setBooks(await getBooks());
  }
  useEffect(() => { load(); }, []);

  async function onCreate(e) {
    e.preventDefault();
    const payload = {
      title: form.title,
      author: form.author,
      isbn: form.isbn,
      totalCopies: Number(form.totalCopies),
      genres: form.genres.split(',').map((s) => s.trim()).filter(Boolean),
      description: form.description,
      coverImage: form.coverImage
    };
    await createBook(payload);
    setForm({ title: '', author: '', isbn: '', totalCopies: 1, genres: '', description: '', coverImage: '' });
    await load();
  }

  async function onUpdate(book, patch) {
    await updateBook(book._id, patch);
    await load();
  }

  async function onDelete(id) {
    await deleteBook(id);
    await load();
  }

  return (
    <div className="animate-fade-in">
      <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>⚙️ Admin Panel</h1>
      
      <div className="card glass" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>➕ Add New Book</h3>
        <form onSubmit={onCreate} style={{ display: 'grid', gap: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            <input placeholder="Author" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} required />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <input placeholder="ISBN" value={form.isbn} onChange={(e) => setForm({ ...form, isbn: e.target.value })} required />
            <input placeholder="Total Copies" type="number" min="0" value={form.totalCopies} onChange={(e) => setForm({ ...form, totalCopies: e.target.value })} required />
          </div>
          <input placeholder="Genres (comma separated, e.g., fiction, thriller)" value={form.genres} onChange={(e) => setForm({ ...form, genres: e.target.value })} />
          <input placeholder="Cover Image URL (e.g., https://...)" value={form.coverImage} onChange={(e) => setForm({ ...form, coverImage: e.target.value })} />
          <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows="3" />
          <button type="submit" style={{ background: 'linear-gradient(135deg, #10b981, #059669)', color: '#fff', width: '200px' }}>
            ➕ Add Book
          </button>
        </form>
      </div>

      <div className="card glass" style={{ padding: '2rem' }}>
        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>📚 Manage Books</h3>
        <div style={{ display: 'grid', gap: '1rem' }}>
          {books.map((b) => (
            <div key={b._id} className="card" style={{ padding: '1.25rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              {b.coverImage && (
                <img src={b.coverImage} alt={b.title} style={{ width: '80px', height: '120px', objectFit: 'cover', borderRadius: '8px' }} 
                  onError={(e) => e.target.style.display = 'none'} />
              )}
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.25rem' }}>{b.title}</div>
                <div style={{ color: 'var(--gray)', marginBottom: '0.5rem' }}>by {b.author} — ISBN {b.isbn}</div>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <span className="badge" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)' }}>
                    Available: {b.availableCopies}/{b.totalCopies}
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <button onClick={() => onUpdate(b, { totalCopies: b.totalCopies + 1 })} style={{ background: 'linear-gradient(135deg, #10b981, #059669)', color: '#fff', padding: '0.5rem 1rem' }}>
                  +1
                </button>
                {b.totalCopies > 0 && (
                  <button onClick={() => onUpdate(b, { totalCopies: b.totalCopies - 1 })} style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: '#fff', padding: '0.5rem 1rem' }}>
                    -1
                  </button>
                )}
                <button onClick={() => onDelete(b._id)} style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)', color: '#fff', padding: '0.5rem 1rem' }}>
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
