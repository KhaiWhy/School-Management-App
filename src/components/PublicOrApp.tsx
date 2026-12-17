import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import Layout from './Layout';

// Wraps pages anyone may land on (like "Page not found"): signed-in people see them inside the
// app's menu, everyone else on a plain page. Unknown links no longer bounce to the sign-in page.
export default function PublicOrApp() {
  const { session, profile, loading } = useAuth();
  if (loading) return <p className="loading-screen">Loading…</p>;
  if (session && profile) return <Layout />;
  return (
    <main className="privacy">
      <article className="privacy-body">
        <p className="breadcrumb"><Link to="/login">Schooling</Link></p>
        <Outlet />
      </article>
    </main>
  );
}
