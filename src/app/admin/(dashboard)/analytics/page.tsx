import { connectDB } from "@/lib/db/connection";
import { Analytics } from "@/lib/db/models";

export const dynamic = "force-dynamic";

export default async function AnalyticsDashboard() {
  await connectDB();

  // 1. Total Visits
  const totalVisits = await Analytics.countDocuments();

  // 2. Unique Visitors (by distinct ipHash)
  const uniqueVisitorsData = await Analytics.aggregate([
    { $group: { _id: "$ipHash" } },
    { $count: "count" }
  ]);
  const uniqueVisitors = uniqueVisitorsData.length > 0 ? uniqueVisitorsData[0].count : 0;

  // 3. Top Countries
  const topCountries = await Analytics.aggregate([
    { $group: { _id: "$country", count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 5 }
  ]);

  // 4. Visits over the last 7 days
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  
  const visitsByDay = await Analytics.aggregate([
    { $match: { visitedAt: { $gte: sevenDaysAgo } } },
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$visitedAt" } },
        count: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ]);

  // 5. Recent Visits (last 10)
  const recentVisits = await Analytics.find()
    .sort({ visitedAt: -1 })
    .limit(10)
    .select("-ipHash"); // Hide ipHash from response for privacy safety

  // Calculate max visits for the bar chart scaling
  const maxVisitsDay = Math.max(...visitsByDay.map(v => v.count), 1);

  return (
    <div className="flex flex-col gap-[var(--spacing-admin-gutter)] max-w-6xl mx-auto pb-20">
      
      {/* Header */}
      <div className="flex flex-col gap-4 mb-4">
        <div className="flex items-center gap-3">
          <a href="/admin" className="admin-btn-outline p-2 hover:bg-[var(--color-admin-text)] hover:text-black">
            <span className="material-symbols-outlined">arrow_back</span>
          </a>
          <h1 className="admin-heading-lg uppercase">Analytics</h1>
        </div>
        <p className="admin-body-md opacity-70">Monitor visitor traffic, origins, and system interactions.</p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="admin-card p-6 border-t-4 border-t-[var(--color-admin-pink)] flex items-center justify-between">
          <div>
            <p className="admin-label-bold opacity-60 mb-1">TOTAL SESSIONS</p>
            <p className="text-5xl font-display-md">{totalVisits}</p>
          </div>
          <span className="material-symbols-outlined text-5xl opacity-20">public</span>
        </div>
        <div className="admin-card p-6 border-t-4 border-t-[var(--color-admin-mint)] flex items-center justify-between">
          <div>
            <p className="admin-label-bold opacity-60 mb-1">UNIQUE VISITORS</p>
            <p className="text-5xl font-display-md">{uniqueVisitors}</p>
          </div>
          <span className="material-symbols-outlined text-5xl opacity-20">fingerprint</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Timeline Chart */}
        <div className="lg:col-span-2 admin-card p-6 flex flex-col min-h-[300px]">
          <h3 className="admin-heading-md mb-6 uppercase border-b-2 border-[var(--color-admin-border)] pb-2">Traffic (Last 7 Days)</h3>
          
          <div className="flex-grow flex items-end gap-2 sm:gap-4 mt-auto pt-10 h-[200px]">
            {visitsByDay.length > 0 ? visitsByDay.map((day, i) => (
              <div key={day._id} className="flex-1 flex flex-col items-center gap-2 group">
                <div className="w-full flex justify-center relative">
                  {/* Tooltip */}
                  <div className="absolute -top-10 bg-black text-white px-2 py-1 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap neo-shadow-sm pointer-events-none">
                    {day.count} visits
                  </div>
                  {/* Bar */}
                  <div 
                    className="w-full max-w-[40px] bg-[var(--color-admin-yellow)] border-2 border-black group-hover:bg-[var(--color-admin-primary)] transition-colors"
                    style={{ height: `${(day.count / maxVisitsDay) * 150}px`, minHeight: '4px' }}
                  ></div>
                </div>
                <span className="text-[10px] font-bold rotate-[-45deg] origin-top-left mt-2 truncate w-full max-w-[40px] opacity-60">{day._id.split('-').slice(1).join('/')}</span>
              </div>
            )) : (
              <div className="w-full h-full flex items-center justify-center opacity-50">No data for the last 7 days.</div>
            )}
          </div>
        </div>

        {/* Top Locations */}
        <div className="admin-card p-6">
          <h3 className="admin-heading-md mb-6 uppercase border-b-2 border-[var(--color-admin-border)] pb-2">Top Regions</h3>
          <div className="flex flex-col gap-4">
            {topCountries.length > 0 ? topCountries.map((c, i) => (
              <div key={c._id} className="flex items-center justify-between p-3 bg-[var(--color-admin-surface-container)] border border-[var(--color-admin-border)]">
                <div className="flex items-center gap-3 truncate">
                  <span className="font-bold text-[var(--color-admin-pink)]">{i + 1}.</span>
                  <span className="truncate">{c._id}</span>
                </div>
                <span className="font-bold bg-[var(--color-admin-text)] text-[var(--color-admin-surface)] px-2 py-1 text-xs">
                  {c.count}
                </span>
              </div>
            )) : (
              <div className="opacity-50 text-center py-4">No location data.</div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="admin-card p-6 overflow-hidden">
        <h3 className="admin-heading-md mb-6 uppercase border-b-2 border-[var(--color-admin-border)] pb-2">Recent Pings</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-[var(--color-admin-border)] text-xs uppercase opacity-60">
                <th className="p-3">Time</th>
                <th className="p-3">Path</th>
                <th className="p-3">Location</th>
                <th className="p-3">Device</th>
                <th className="p-3">Browser</th>
              </tr>
            </thead>
            <tbody>
              {recentVisits.map((visit, i) => (
                <tr key={visit._id.toString()} className="border-b border-[var(--color-admin-border)] hover:bg-[var(--color-admin-surface-container)] transition-colors text-sm">
                  <td className="p-3 whitespace-nowrap">{new Date(visit.visitedAt).toLocaleString()}</td>
                  <td className="p-3 font-mono text-xs">{visit.path}</td>
                  <td className="p-3">
                    <span className="bg-[var(--color-admin-mint)]/20 text-[var(--color-admin-mint)] px-2 py-1 text-xs rounded-sm border border-[var(--color-admin-mint)]/30">
                      {visit.city !== 'Unknown' ? `${visit.city}, ` : ''}{visit.country}
                    </span>
                  </td>
                  <td className="p-3 capitalize">{visit.device}</td>
                  <td className="p-3">{visit.browser}</td>
                </tr>
              ))}
              {recentVisits.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center opacity-50">Awaiting incoming pings...</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
