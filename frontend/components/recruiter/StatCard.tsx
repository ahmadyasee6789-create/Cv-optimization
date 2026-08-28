import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  change?: string;
}

export default function StatsCard({
  title,
  value,
  icon,
  change,
}: StatsCardProps) {
  const Icon = icon;

  const positive =
    change?.startsWith("▲") || change?.startsWith("+");

  return (
    <div className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        {/* Content */}
        <div>
          <p className="text-sm font-medium text-gray-500">
            {title}
          </p>

          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-gray-900">
            {value}
          </h2>
        </div>

        {/* Icon */}
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8f5fc] text-[#0288d1] transition-transform duration-300 group-hover:scale-105">
          <Icon
            className="h-5 w-5"
            strokeWidth={1.8}
          />
        </div>
      </div>

      {/* Change */}
      {change && (
        <div className="mt-4 flex items-center justify-between">
          <div
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
              positive
                ? "bg-green-50 text-green-600"
                : "bg-red-50 text-red-600"
            }`}
          >
            {positive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}

            {change}
          </div>

          <span className="text-xs text-gray-400">
            vs last month
          </span>
        </div>
      )}
    </div>
  );
}