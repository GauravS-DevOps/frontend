import { Link } from 'react-router-dom';
import { useAuth } from '@/context';

/**
 * Unauthorized Component (403 Page)
 */
export function Unauthorized() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-center">
      <div className="text-8xl">🚫</div>
      <h1 className="mt-6 text-4xl font-bold text-white">Access Denied</h1>
      <p className="mt-4 text-lg text-slate-400">
        You don't have permission to access this page.
      </p>
      <div className="mt-8 flex gap-4">
        <Link
          to={isAuthenticated ? '/dashboard' : '/'}
          className="rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-emerald-700"
        >
          {isAuthenticated ? 'Go to Dashboard' : 'Go Home'}
        </Link>
        {!isAuthenticated && (
          <Link
            to="/auth/login"
            className="rounded-lg border border-slate-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Sign In
          </Link>
        )}
      </div>
    </div>
  );
}
