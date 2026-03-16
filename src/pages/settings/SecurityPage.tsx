import { useState } from 'react';

export default function SecurityPage() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.newPassword !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    setLoading(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    setLoading(false);
    setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    alert('Password updated successfully!');
  };

  return (
    <div className="max-w-2xl space-y-6">
      {/* Change Password */}
      <form onSubmit={handleSubmit} className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
        <h2 className="text-lg font-semibold text-white">Change Password</h2>
        <p className="mt-1 text-sm text-slate-400">
          Update your password to keep your account secure.
        </p>

        <div className="mt-6 space-y-6">
          <div>
            <label htmlFor="currentPassword" className="block text-sm font-medium text-slate-300">
              Current Password
            </label>
            <input
              type="password"
              id="currentPassword"
              value={formData.currentPassword}
              onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
              required
              className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-3 text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="newPassword" className="block text-sm font-medium text-slate-300">
              New Password
            </label>
            <input
              type="password"
              id="newPassword"
              value={formData.newPassword}
              onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
              required
              minLength={8}
              className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-3 text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-300">
              Confirm New Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              required
              className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-3 text-white focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-6 rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-50"
        >
          {loading ? 'Updating...' : 'Update Password'}
        </button>
      </form>

      {/* Two-Factor Auth */}
      <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
        <h2 className="text-lg font-semibold text-white">Two-Factor Authentication</h2>
        <p className="mt-1 text-sm text-slate-400">
          Add an extra layer of security to your account.
        </p>
        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs text-red-400">
              Disabled
            </span>
            <span className="text-sm text-slate-400">
              2FA is not enabled for your account
            </span>
          </div>
          <button className="rounded-lg border border-emerald-500 px-4 py-2 text-sm text-emerald-400 transition-colors hover:bg-emerald-500/10">
            Enable 2FA
          </button>
        </div>
      </div>

      {/* Sessions */}
      <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
        <h2 className="text-lg font-semibold text-white">Active Sessions</h2>
        <p className="mt-1 text-sm text-slate-400">
          Manage your active sessions across devices.
        </p>
        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between rounded-lg bg-slate-900 p-4">
            <div>
              <p className="text-sm text-white">Chrome on Windows</p>
              <p className="text-xs text-slate-500">Current session • Last active now</p>
            </div>
            <span className="rounded-full bg-emerald-500/20 px-2 py-1 text-xs text-emerald-400">
              Current
            </span>
          </div>
        </div>
        <button className="mt-4 text-sm text-red-400 hover:text-red-300">
          Sign out all other sessions
        </button>
      </div>
    </div>
  );
}
