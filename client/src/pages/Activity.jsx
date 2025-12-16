import { useEffect, useState } from 'react';
import { allIssues } from '../api/issues.js';

export default function Activity() {
  const [issues, setIssues] = useState([]);
  useEffect(() => { (async () => setIssues(await allIssues()))(); }, []);
  return (
    <div>
      <h2>Activity (Issues)</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>Book</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>User</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>Status</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>Issued</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>Due</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>Returned</th>
          </tr>
        </thead>
        <tbody>
          {issues.map((i) => (
            <tr key={i._id}>
              <td style={{ borderBottom: '1px solid #f3f4f6' }}>{i.bookId}</td>
              <td style={{ borderBottom: '1px solid #f3f4f6' }}>{i.userId}</td>
              <td style={{ borderBottom: '1px solid #f3f4f6' }}>{i.status}</td>
              <td style={{ borderBottom: '1px solid #f3f4f6' }}>{new Date(i.issueDate).toLocaleString()}</td>
              <td style={{ borderBottom: '1px solid #f3f4f6' }}>{new Date(i.dueDate).toLocaleString()}</td>
              <td style={{ borderBottom: '1px solid #f3f4f6' }}>{i.returnDate ? new Date(i.returnDate).toLocaleString() : '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
