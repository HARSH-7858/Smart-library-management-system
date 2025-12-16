export default function BookCard({ book, onIssue, onReturn, issued }) {
  const available = book.availableCopies > 0;
  
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {book.coverImage && (
        <div style={{ 
          width: '100%', 
          height: '250px', 
          marginBottom: '1rem', 
          borderRadius: '12px', 
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <img 
            src={book.coverImage} 
            alt={book.title}
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover',
              transition: 'transform 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.innerHTML = '<div style="display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; font-size: 4rem;">📚</div>';
            }}
          />
        </div>
      )}
      
      <div style={{ marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--dark)' }}>
          {book.title}
        </h3>
        <p style={{ color: 'var(--gray)', fontSize: '0.95rem', marginBottom: '0.75rem' }}>
          ✍️ {book.author}
        </p>
        {book.genres && book.genres.length > 0 && (
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
            {book.genres.slice(0, 3).map((g, i) => (
              <span key={i} className="badge" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)' }}>
                {g}
              </span>
            ))}
          </div>
        )}
      </div>
      
      <p style={{ color: 'var(--gray)', fontSize: '0.9rem', marginBottom: '1rem', flex: 1, lineHeight: 1.6 }}>
        {book.description || 'No description available'}
      </p>
      
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: '0.85rem', color: 'var(--gray)', marginBottom: '0.25rem' }}>Availability</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: available ? 'var(--success)' : 'var(--danger)' }}>
              {book.availableCopies}/{book.totalCopies}
            </div>
            <span style={{ fontSize: '0.75rem', padding: '0.15rem 0.5rem', borderRadius: '8px', background: available ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)', color: available ? 'var(--success)' : 'var(--danger)', fontWeight: 600 }}>
              {available ? '✓ Available' : '✗ Unavailable'}
            </span>
          </div>
        </div>
        
        <div>
          {!issued && available && (
            <button onClick={() => onIssue(book)} style={{ background: 'linear-gradient(135deg, #10b981, #059669)', color: '#fff' }}>
              📖 Issue
            </button>
          )}
          {issued && (
            <button onClick={() => onReturn(book)} style={{ background: 'linear-gradient(135deg, #3b82f6, #2563eb)', color: '#fff' }}>
              ↩️ Return
            </button>
          )}
          {!issued && !available && (
            <button disabled style={{ background: '#e5e7eb', color: '#9ca3af', cursor: 'not-allowed' }}>
              Out of Stock
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
