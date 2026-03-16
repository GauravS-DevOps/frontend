export default function ProfileSettingsPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Profile Settings</h1>
        <p className="mt-1 text-muted-foreground">Manage your personal information</p>
      </div>

      <div className="max-w-2xl rounded-lg border border-border bg-card p-6">
        <form className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
              JD
            </div>
            <button
              type="button"
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted"
            >
              Change Avatar
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-foreground">
                First Name
              </label>
              <input
                type="text"
                defaultValue="John"
                className="mt-1 block w-full rounded-lg border border-border bg-input-background px-3 py-2 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground">
                Last Name
              </label>
              <input
                type="text"
                defaultValue="Doe"
                className="mt-1 block w-full rounded-lg border border-border bg-input-background px-3 py-2 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground">
              Email Address
            </label>
            <input
              type="email"
              defaultValue="john.doe@example.com"
              className="mt-1 block w-full rounded-lg border border-border bg-input-background px-3 py-2 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground">
              Bio
            </label>
            <textarea
              rows={4}
              defaultValue="Software developer passionate about React and TypeScript."
              className="mt-1 block w-full rounded-lg border border-border bg-input-background px-3 py-2 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
