export default function AnalyticsPage() {
  const stats = [
    { label: 'Total Users', value: '12,345', change: '+12%', positive: true },
    { label: 'Page Views', value: '98,765', change: '+8%', positive: true },
    { label: 'Bounce Rate', value: '32%', change: '-5%', positive: true },
    { label: 'Avg. Session', value: '4m 32s', change: '-2%', positive: false },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="mt-1 text-muted-foreground">
          Monitor your application performance and user engagement
        </p>
      </div>

      {/* Stats Grid */}
      <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-border bg-card p-6"
          >
            <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
            <div className="mt-2 flex items-baseline gap-2">
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
              <span
                className={`text-sm font-medium ${
                  stat.positive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}
              >
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Placeholder */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold text-foreground">Traffic Overview</h2>
          <div className="flex h-64 items-center justify-center rounded-lg bg-muted">
            <div className="text-center">
              <p className="text-4xl">📊</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Traffic chart placeholder
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold text-foreground">User Distribution</h2>
          <div className="flex h-64 items-center justify-center rounded-lg bg-muted">
            <div className="text-center">
              <p className="text-4xl">🥧</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Pie chart placeholder
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mt-6 rounded-lg border border-border bg-card p-6">
        <h2 className="mb-4 text-lg font-semibold text-foreground">Recent Activity</h2>
        <div className="space-y-4">
          {[
            { action: 'User signed up', user: 'john@example.com', time: '2 minutes ago' },
            { action: 'Order completed', user: 'jane@example.com', time: '15 minutes ago' },
            { action: 'Report generated', user: 'admin@example.com', time: '1 hour ago' },
            { action: 'Settings updated', user: 'bob@example.com', time: '3 hours ago' },
          ].map((activity, index) => (
            <div
              key={index}
              className="flex items-center justify-between border-b border-border pb-4 last:border-0 last:pb-0"
            >
              <div>
                <p className="font-medium text-foreground">{activity.action}</p>
                <p className="text-sm text-muted-foreground">{activity.user}</p>
              </div>
              <p className="text-sm text-muted-foreground">{activity.time}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
