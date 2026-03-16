export default function SecuritySettingsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Security Settings</h1>
        <p className="mt-1 text-muted-foreground">Manage your password and security preferences</p>
      </div>

      <div className="max-w-2xl space-y-6">
        {/* Change Password */}
        <div className="rounded-lg border border-border bg-card p-6">
          <h2 className="text-lg font-semibold text-foreground">Change Password</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Update your password regularly to keep your account secure
          </p>

          <form className="mt-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground">
                Current Password
              </label>
              <input
                type="password"
                className="mt-1 block w-full rounded-lg border border-border bg-input-background px-3 py-2 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground">
                New Password
              </label>
              <input
                type="password"
                className="mt-1 block w-full rounded-lg border border-border bg-input-background px-3 py-2 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground">
                Confirm New Password
              </label>
              <input
                type="password"
                className="mt-1 block w-full rounded-lg border border-border bg-input-background px-3 py-2 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Update Password
            </button>
          </form>
        </div>

        {/* Two-Factor Authentication */}
        <div className="rounded-lg border border-border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Two-Factor Authentication
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Add an extra layer of security to your account
              </p>
            </div>
            <button className="rounded-lg border border-primary px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/10">
              Enable 2FA
            </button>
          </div>
        </div>

        {/* Active Sessions */}
        <div className="rounded-lg border border-border bg-card p-6">
          <h2 className="text-lg font-semibold text-foreground">Active Sessions</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage devices where you're logged in
          </p>

          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between rounded-lg border border-border p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-lg">
                  💻
                </div>
                <div>
                  <p className="font-medium text-foreground">Chrome on macOS</p>
                  <p className="text-sm text-muted-foreground">Current session</p>
                </div>
              </div>
              <span className="rounded-full bg-green-500/10 px-2 py-1 text-xs font-medium text-green-600 dark:text-green-400">
                Active
              </span>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="rounded-lg border border-destructive bg-destructive/10 p-6">
          <h2 className="text-lg font-semibold text-destructive">Danger Zone</h2>
          <p className="mt-1 text-sm text-destructive/80">
            Irreversible and destructive actions
          </p>
          <button className="mt-4 rounded-lg bg-destructive px-4 py-2 text-sm font-semibold text-destructive-foreground hover:opacity-90">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
