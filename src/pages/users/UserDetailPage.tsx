import { useParams, Link } from 'react-router-dom';

export default function UserDetailPage() {
  const { id } = useParams<{ id: string }>();

  // Mock user data - in real app, fetch from API
  const user = {
    id,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Admin',
    status: 'active',
    createdAt: '2024-01-15',
    lastLogin: '2024-01-20 14:32',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link to="/users" className="text-sm text-emerald-400 hover:text-emerald-300">
            ← Back to Users
          </Link>
          <h1 className="mt-2 text-3xl font-bold text-white">{user.name}</h1>
        </div>
        <Link
          to={`/users/${id}/edit`}
          className="rounded-lg bg-emerald-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-emerald-700"
        >
          Edit User
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
          <h2 className="text-lg font-semibold text-white">User Information</h2>
          <dl className="mt-4 space-y-4">
            <div>
              <dt className="text-sm text-slate-400">Email</dt>
              <dd className="text-white">{user.email}</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-400">Role</dt>
              <dd className="text-white">{user.role}</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-400">Status</dt>
              <dd>
                <span
                  className={`rounded-full px-3 py-1 text-xs ${
                    user.status === 'active'
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'bg-red-500/20 text-red-400'
                  }`}
                >
                  {user.status}
                </span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
          <h2 className="text-lg font-semibold text-white">Activity</h2>
          <dl className="mt-4 space-y-4">
            <div>
              <dt className="text-sm text-slate-400">Account Created</dt>
              <dd className="text-white">{user.createdAt}</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-400">Last Login</dt>
              <dd className="text-white">{user.lastLogin}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
