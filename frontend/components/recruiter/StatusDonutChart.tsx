"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

interface DonutDatum {
  name: string;
  value: number;
}

interface StatusDonutChartProps {
  title: string;
  subtitle?: string;
  data: DonutDatum[];
  colors?: string[];
}

const DEFAULT_COLORS = ["#8B6DF2", "#14B8A6", "#F59E0B", "#EF4444", "#3B82F6"];

export default function StatusDonutChart({
  title,
  subtitle,
  data,
  colors = DEFAULT_COLORS,
}: StatusDonutChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const isEmpty = total === 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
      </div>

      {isEmpty ? (
        <div className="flex h-[260px] flex-col items-center justify-center text-center">
          <div className="h-24 w-24 rounded-full border-8 border-slate-100" />
          <p className="mt-4 text-sm font-medium text-slate-500">
            No data yet
          </p>
          <p className="text-xs text-slate-400">
            This fills in once you have activity to show
          </p>
        </div>
      ) : (
        <>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={65}
                  outerRadius={90}
                  paddingAngle={4}
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={colors[index % colors.length]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value: number, name: string) => [
                    `${value} (${Math.round((value / total) * 100)}%)`,
                    name,
                  ]}
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid #e2e8f0",
                    fontSize: 13,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="space-y-3">
            {data.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: colors[index % colors.length] }}
                  />
                  <span className="text-sm text-slate-600">{item.name}</span>
                </div>

                <span className="text-sm font-semibold text-slate-900">
                  {Math.round((item.value / total) * 100)}%
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}