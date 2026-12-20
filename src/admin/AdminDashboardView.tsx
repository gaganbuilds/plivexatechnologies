import { useEffect, useState } from 'react';
import { adminFetch } from './adminApi';
import { navigateTo } from '../utils/navigation';

interface DashboardData {
  summary: {
    total: number;
    newCount: number;
    inProgress: number;
    followUpRequired: number;
    converted: number;
    closedLost: number;
  };
  statusDistribution: { status: string; count: number }[];
  sourceBreakdown: { source: string; count: number }[];
  trend: { date: string; count: number }[];
  recentEnquiries: {
    id: number;
    enquiry_type: 'contact' | 'project';
    full_name: string;
    email: string;
    context: string;
    status: string;
    created_at: string;
  }[];
  upcomingFollowUps: {
    id: number;
    enquiry_type: string;
    enquiry_id: number;
    due_date: string;
    due_time: string;
    notes: string;
    assigned_name: string | null;
  }[];
  recentActivity: {
    id: number;
    actor_name: string;
    action: string;
    details: string;
    created_at: string;
  }[];
}

export function AdminDashboardView() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    adminFetch<DashboardData>('/api/admin/dashboard')
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return <p className="text-[14px] text-[#E32636]">{error}</p>;
  }
  if (!data) {
    return <p className="text-[14px] text-[#666666]">Loading dashboard...</p>;
  }

  const cards = [
    { label: 'Total Enquiries', value: data.summary.total },
    { label: 'New Enquiries', value: data.summary.newCount, accent: true },
    { label: 'In Progress', value: data.summary.inProgress },
    { label: 'Follow-up Required', value: data.summary.followUpRequired },
    { label: 'Converted Leads', value: data.summary.converted },
    { label: 'Closed / Lost Leads', value: data.summary.closedLost },
  ];

  const maxTrend = Math.max(1, ...data.trend.map((t) => t.count));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[24px] font-semibold text-[#171717]">CRM Dashboard</h1>
        <p className="text-[14px] text-[#666666]">
          Live overview from persistent database records.
        </p>
      </div>

      {/* 6 Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {cards.map((c) => (
          <div
            key={c.label}
            className="bg-white border border-[#E5E5E5] rounded-[12px] p-4"
          >
            <p className="text-[12px] font-medium text-[#666666]">{c.label}</p>
            <p
              className={`mt-2 text-[28px] font-bold tabular-nums ${
                c.accent ? 'text-[#E32636]' : 'text-[#171717]'
              }`}
            >
              {c.value}
            </p>
          </div>
        ))}
      </div>

      {/* Trend & Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white border border-[#E5E5E5] rounded-[12px] p-5">
          <h2 className="text-[16px] font-semibold text-[#171717]">
            14-Day Enquiry Trend
          </h2>
          <div className="mt-5 flex items-end gap-2 h-[140px]">
            {data.trend.map((pt) => {
              const pct = Math.round((pt.count / maxTrend) * 100);
              return (
                <div
                  key={pt.date}
                  className="flex-1 flex flex-col items-center justify-end gap-1 h-full"
                  title={`${pt.date}: ${pt.count}`}
                >
                  <span className="text-[10px] text-[#666666] tabular-nums">
                    {pt.count > 0 ? pt.count : ''}
                  </span>
                  <div
                    className="w-full rounded-t-[4px] bg-[#E32636]/85 min-h-[4px]"
                    style={{ height: `${Math.max(4, pct)}%` }}
                  />
                  <span className="text-[9px] text-[#999999] rotate-0">
                    {pt.date.slice(8)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-3 bg-white border border-[#E5E5E5] rounded-[12px] p-5">
          <h2 className="text-[16px] font-semibold text-[#171717] mb-3">
            Enquiry Sources
          </h2>
          <div className="space-y-2.5">
            {data.sourceBreakdown.map((s) => (
              <div
                key={s.source}
                className="flex items-center justify-between text-[13.5px]"
              >
                <span className="text-[#555555]">{s.source}</span>
                <span className="font-semibold text-[#171717] tabular-nums">
                  {s.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 bg-white border border-[#E5E5E5] rounded-[12px] p-5">
          <h2 className="text-[16px] font-semibold text-[#171717] mb-3">
            Status Distribution
          </h2>
          <div className="space-y-2">
            {data.statusDistribution.map((s) => (
              <div
                key={s.status}
                className="flex items-center justify-between text-[13px]"
              >
                <span className="text-[#555555]">{s.status}</span>
                <span className="font-semibold text-[#171717] tabular-nums">
                  {s.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Enquiries, Follow-ups, Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white border border-[#E5E5E5] rounded-[12px] p-5">
          <h2 className="text-[16px] font-semibold text-[#171717] mb-3">
            Recent Enquiries
          </h2>
          {data.recentEnquiries.length === 0 ? (
            <p className="text-[13.5px] text-[#888888]">
              No enquiries recorded yet.
            </p>
          ) : (
            <div className="divide-y divide-[#F0F0F0]">
              {data.recentEnquiries.map((e) => (
                <a
                  key={`${e.enquiry_type}-${e.id}`}
                  href={`/admin/enquiries/${e.id}?type=${e.enquiry_type}`}
                  onClick={(ev) => {
                    ev.preventDefault();
                    navigateTo(`/admin/enquiries/${e.id}?type=${e.enquiry_type}`);
                  }}
                  className="py-2.5 flex items-center justify-between gap-3 hover:bg-[#FAFAFA] px-2 -mx-2 rounded-[6px]"
                >
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-[#171717] truncate">
                      {e.full_name}
                    </p>
                    <p className="text-[12px] text-[#666666] truncate">
                      {e.enquiry_type.toUpperCase()} • {e.context}
                    </p>
                  </div>
                  <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-[#F4F4F5] text-[11.5px] font-medium text-[#171717]">
                    {e.status}
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-3 bg-white border border-[#E5E5E5] rounded-[12px] p-5">
          <h2 className="text-[16px] font-semibold text-[#171717] mb-3">
            Upcoming Follow-ups
          </h2>
          {data.upcomingFollowUps.length === 0 ? (
            <p className="text-[13.5px] text-[#888888]">No pending follow-ups.</p>
          ) : (
            <div className="space-y-2.5">
              {data.upcomingFollowUps.map((f) => (
                <div key={f.id} className="p-2.5 rounded-[8px] bg-[#F9F9FA] border border-[#E5E5E5]">
                  <p className="text-[12.5px] font-semibold text-[#E32636]">
                    {f.due_date} {f.due_time}
                  </p>
                  <p className="text-[13px] text-[#171717] mt-0.5">
                    {f.notes || `${f.enquiry_type} #${f.enquiry_id}`}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-3 bg-white border border-[#E5E5E5] rounded-[12px] p-5">
          <h2 className="text-[16px] font-semibold text-[#171717] mb-3">
            Latest CRM Activity
          </h2>
          {data.recentActivity.length === 0 ? (
            <p className="text-[13.5px] text-[#888888]">No activity logged yet.</p>
          ) : (
            <div className="space-y-2.5">
              {data.recentActivity.map((a) => (
                <div key={a.id} className="text-[12.5px]">
                  <p className="font-semibold text-[#171717]">
                    {a.actor_name}: <span className="font-normal">{a.action}</span>
                  </p>
                  <p className="text-[#666666] truncate">{a.details}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
