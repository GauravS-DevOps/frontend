import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white md:text-6xl">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
              React Boilerplate
            </span>
          </h1>
          <p className="mt-6 text-xl text-slate-400">
            A comprehensive React + TypeScript + Tailwind CSS 4 starter template
            with dynamic routing, API interceptors, and authentication.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/auth/login"
              className="rounded-lg bg-emerald-600 px-8 py-3 font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              Sign In
            </Link>
            <Link
              to="/auth/register"
              className="rounded-lg border border-slate-600 px-8 py-3 font-semibold text-white transition-colors hover:border-emerald-500 hover:bg-slate-800"
            >
              Create Account
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mt-24 grid gap-8 md:grid-cols-3">
          <FeatureCard
            icon="🔐"
            title="JWT Authentication"
            description="Secure token-based authentication with automatic refresh and cookie storage."
          />
          <FeatureCard
            icon="🛣️"
            title="Dynamic Routing"
            description="JSON-based route configuration with role-based access control."
          />
          <FeatureCard
            icon="📦"
            title="API Interceptors"
            description="Axios interceptors with retry logic, caching, and error handling."
          />
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
      <div className="mb-4 text-4xl">{icon}</div>
      <h3 className="mb-2 text-xl font-semibold text-white">{title}</h3>
      <p className="text-slate-400">{description}</p>
    </div>
  );
}
