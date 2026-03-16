import { Link } from 'react-router-dom';

interface NotFoundProps {
  layout?: 'public' | 'protected' | 'auth';
}

/**
 * NotFound Component (404 Page)
 */
export function NotFound({ layout = 'public' }: NotFoundProps) {
  const homeLink = layout === 'protected' ? '/dashboard' : '/';

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="text-8xl">🔍</div>
      <h1 className="mt-6 text-4xl font-bold text-white">Page Not Found</h1>
      <p className="mt-4 text-lg text-slate-400">
        Sorry, the page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to={homeLink}
        className="mt-8 rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-emerald-700"
      >
        Go Back Home
      </Link>
    </div>
  );
}
