export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-20">
      <div className="mx-auto max-w-4xl px-6">
        <h1 className="text-4xl font-bold text-white">About Us</h1>
        <div className="mt-8 space-y-6 text-slate-300">
          <p>
            This is a comprehensive React boilerplate designed to help you build
            production-ready applications quickly.
          </p>
          <p>
            Features include dynamic routing based on JSON configuration, role-based
            access control, API interceptors with caching and retry logic, and secure
            JWT authentication.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
            <h3 className="text-lg font-semibold text-white">Our Mission</h3>
            <p className="mt-2 text-slate-400">
              To provide developers with a solid foundation for building modern web applications.
            </p>
          </div>
          <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
            <h3 className="text-lg font-semibold text-white">Our Stack</h3>
            <p className="mt-2 text-slate-400">
              React 19, TypeScript, Tailwind CSS 4, Vite, Axios, React Router
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
