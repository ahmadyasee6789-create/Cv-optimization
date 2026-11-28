"use client";

import { Search } from "lucide-react";
import {
  APPLICATION_STATUSES,
  ApplicationFiltersState,
} from "@/types/application";

interface JobOption {
  id: number;
  title: string;
}

interface ApplicationFiltersProps {
  filters: ApplicationFiltersState;
  onChange: (filters: ApplicationFiltersState) => void;
  jobs?: JobOption[];
}

const STATUS_LABELS: Record<string, string> = {
  applied: "Applied",
  screening: "Screening",
  screened: "Screened",
  shortlisted: "Shortlisted",
  interview_scheduled: "Interview scheduled",
  interview_completed: "Interview completed",
  selected: "Selected",
  offer_sent: "Offer sent",
  hired: "Hired",
  rejected: "Rejected",
  withdrawn: "Withdrawn",
};

export default function ApplicationFilters({
  filters,
  onChange,
  jobs = [],
}: ApplicationFiltersProps) {
  function update<K extends keyof ApplicationFiltersState>(
    key: K,
    value: ApplicationFiltersState[K]
  ) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="relative min-w-[220px] flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={filters.search}
          onChange={(e) => update("search", e.target.value)}
          placeholder="Search by name or email"
          className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      <select
        value={filters.status}
        onChange={(e) =>
          update("status", e.target.value as ApplicationFiltersState["status"])
        }
        className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
      >
        <option value="">All statuses</option>
        {APPLICATION_STATUSES.map((status) => (
          <option key={status} value={status}>
            {STATUS_LABELS[status]}
          </option>
        ))}
      </select>

      {jobs.length > 0 && (
        <select
          value={filters.jobId}
          onChange={(e) =>
            update(
              "jobId",
              e.target.value ? Number(e.target.value) : ("" as const)
            )
          }
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
        >
          <option value="">All jobs</option>
          {jobs.map((job) => (
            <option key={job.id} value={job.id}>
              {job.title}
            </option>
          ))}
        </select>
      )}

      <div className="flex items-center gap-2">
        <input
          type="number"
          min={0}
          max={100}
          value={filters.minAiScore}
          onChange={(e) =>
            update(
              "minAiScore",
              e.target.value === "" ? "" : Number(e.target.value)
            )
          }
          placeholder="Min score"
          className="w-24 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
        />
        <span className="text-sm text-slate-400">to</span>
        <input
          type="number"
          min={0}
          max={100}
          value={filters.maxAiScore}
          onChange={(e) =>
            update(
              "maxAiScore",
              e.target.value === "" ? "" : Number(e.target.value)
            )
          }
          placeholder="Max score"
          className="w-24 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
        />
      </div>
    </div>
  );
}
