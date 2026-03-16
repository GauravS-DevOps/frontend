export default function ReportsPage() {
  const reports = [
    { name: 'User Growth', value: '+24%', trend: 'up', description: 'vs last month' },
    { name: 'Revenue', value: '$45.2K', trend: 'up', description: 'vs last month' },
    { name: 'Active Users', value: '1,234', trend: 'up', description: 'daily active' },
    { name: 'Churn Rate', value: '2.1%', trend: 'down', description: 'vs last month' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Reports</h1>
        <p className="mt-1 text-slate-400">Analytics and performance metrics</p>
      </div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {reports.map((report) => (
          <div
            key={report.name}
            className="rounded-xl border border-slate-700 bg-slate-800/50 p-6"
          >
            <p className="text-sm text-slate-400">{report.name}</p>
            <div className="mt-2 flex items-baseline gap-2">
              <p className="text-2xl font-bold text-white">{report.value}</p>
              <span
                className={`text-sm ${
                  report.trend === 'up' ? 'text-emerald-400' : 'text-red-400'
                }`}
              >
                {report.trend === 'up' ? '↑' : '↓'}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">{report.description}</p>
          </div>
        ))}
      </div>

      {/* Chart Placeholder */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
          <h2 className="text-lg font-semibold text-white">Revenue Over Time</h2>
          <div className="mt-4 flex h-64 items-center justify-center rounded-lg bg-slate-900">
            <p className="text-slate-500">📊 Chart placeholder - integrate with Chart.js or Recharts</p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
          <h2 className="text-lg font-semibold text-white">User Distribution</h2>
          <div className="mt-4 flex h-64 items-center justify-center rounded-lg bg-slate-900">
            <p className="text-slate-500">🥧 Chart placeholder - integrate with Chart.js or Recharts</p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6">
        <h2 className="text-lg font-semibold text-white">Recent Report Downloads</h2>
        <div className="mt-4 space-y-3">
          {['Monthly Sales Report', 'User Analytics Q4', 'Revenue Summary'].map((report, i) => (
            <div
              key={report}
              className="flex items-center justify-between rounded-lg bg-slate-900 p-4"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">📄</span>
                <div>
                  <p className="text-sm text-white">{report}</p>
                  <p className="text-xs text-slate-500">Downloaded {i + 1} day(s) ago</p>
                </div>
              </div>
              <button className="text-sm text-emerald-400 hover:text-emerald-300">
                Download
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
