import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function NotFound() {
  const { session, profile } = useAuth();
  const signedIn = Boolean(session && profile);
  return (
    <section className="page">
      <h1 className="page-title">Page not found</h1>
      <p className="empty">
        That page doesn't exist. The link may be mistyped or out of date.{' '}
        {signedIn ? <Link to="/">Back to homepage</Link> : <Link to="/login">Go to sign in</Link>}
      </p>
    </section>
  );
}
