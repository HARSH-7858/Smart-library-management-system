import { useEffect, useState } from 'react';
import http from '../api/http.js';

export default function Dashboard() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    (async () => {
      const { data } = await http.get('/api/dashboard/summary');
      setSummary(data.summary);
    })();
  }, []);

  if (!summary) return <LoadingSpinner />;

  return (
    <div className="animate-fade-in">
      <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>📊 Dashboard</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <StatCard title="Total Books" value={summary.totalBooks} icon="📚" color="linear-gradient(135deg, #6366f1, #8b5cf6)" />
        <StatCard title="Issued" value={summary.issuedCount} icon="📖" color="linear-gradient(135deg, #10b981, #059669)" />
        <StatCard title="Overdue" value={summary.overdueCount} icon="⏰" color="linear-gradient(135deg, #f59e0b, #d97706)" />
        <StatCard title="Active Users" value={summary.totalUsersIssued} icon="👥" color="linear-gradient(135deg, #ec4899, #db2777)" />
      </div>
      
      <div className="card glass" style={{ padding: '2rem' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          🔥 Popular Books
        </h3>
        {summary.popular.length === 0 ? (
          <p style={{ color: 'var(--gray)', textAlign: 'center', padding: '2rem' }}>No popular books yet</p>
        ) : (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {summary.popular.map((p, i) => (
              <div key={p.bookId} className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(99, 102, 241, 0.03)' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '1.1rem' }}>
                  #{i + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '1.05rem', marginBottom: '0.25rem' }}>{p.title}</div>
                  <div style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>by {p.author}</div>
                </div>
                <div className="badge" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff' }}>
                  {p.count} issues
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="card" style={{ background: color, color: '#fff', padding: '1.75rem', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-20px', right: '-20px', fontSize: '5rem', opacity: 0.2 }}>
        {icon}
      </div>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '0.5rem', fontWeight: 500 }}>{title}</div>
        <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>{value}</div>
      </div>
    </div>
  );
}

function LoadingSpinner() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
      <div className="loading" style={{ width: '50px', height: '50px', borderWidth: '5px', borderColor: 'var(--primary)', borderTopColor: 'transparent' }}></div>
    </div>
  );
}
