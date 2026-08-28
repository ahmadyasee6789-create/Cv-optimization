"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// ---------------------------------------------------------------------------
// Mock data — swap for real weekly application/job stats from your API
// ---------------------------------------------------------------------------
const data = [
  { day: "Mon", applications: 4, jobs: 1 },
  { day: "Tue", applications: 7, jobs: 0 },
  { day: "Wed", applications: 5, jobs: 2 },
  { day: "Thu", applications: 9, jobs: 1 },
  { day: "Fri", applications: 12, jobs: 0 },
  { day: "Sat", applications: 6, jobs: 0 },
  { day: "Sun", applications: 8, jobs: 1 },
];

export default function AnalyticsChart() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900">Activity</h2>
        <p className="text-sm text-slate-500">Applications received this week</p>
      </div>

      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="applicationsFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0288d1" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#0288d1" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />

            <XAxis
              dataKey="day"
              tick={{ fontSize: 12, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "#94a3b8" }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />

            <Tooltip
              contentStyle={{
                borderRadius: 12,
                border: "1px solid #e2e8f0",
                fontSize: 13,
              }}
            />

            <Area
              type="monotone"
              dataKey="applications"
              stroke="#0288d1"
              strokeWidth={2}
              fill="url(#applicationsFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}