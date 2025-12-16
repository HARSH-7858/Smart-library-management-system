import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', marginTop: '3rem' }}>
      <h2>404 - Not Found</h2>
      <p>Go back to <Link to="/">Dashboard</Link></p>
    </div>
  );
}
