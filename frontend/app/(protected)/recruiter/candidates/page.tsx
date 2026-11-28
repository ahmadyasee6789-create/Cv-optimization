"use client";

import Link from "next/link";
import { Eye, Search } from "lucide-react";
import { useEffect, useState } from "react";
import Pagination from "@/components/applications/Pagination";
import ScoreBadge from "@/components/ScoreBadge";
import { apiUrl, httpJson } from "@/lib/http";
import { getRecruiterCandidates } from "@/lib/recruiter-candidate";
import { Candidate, CandidateFiltersState, PaginatedCandidates } from "@/types/recruiter-candidate";

interface RecruiterJob {
  id: number;
  title: string;
}

const INITIAL_QUERY: CandidateFiltersState = {
  search: "",
  minScore: "",
  jobId: "",
  page: 1,
};

export default function RecruiterCandidatesPage() {
  const [query, setQuery] = useState(INITIAL_QUERY);
  const [searchInput, setSearchInput] = useState("");
  const [data, setData] = useState<PaginatedCandidates | null>(null);
  const [jobs, setJobs] = useState<RecruiterJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setQuery((current) => ({ ...current, search: searchInput.trim(), page: 1 }));
    }, 300);
    return () => window.clearTimeout(timeout);
  }, [searchInput]);

  useEffect(() => {
    let cancelled = false;
    httpJson<RecruiterJob[]>(apiUrl("/jobs/mine"))
      .then((result) => {
        if (!cancelled) setJobs(result);
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Could not load jobs");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const result = await getRecruiterCandidates(query);
        if (!cancelled) setData(result);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [query]);

  function updateFilter<K extends "jobId" | "minScore">(
    key: K,
    value: CandidateFiltersState[K]
  ) {
    setQuery((current) => ({ ...current, [key]: value, page: 1 }));
  }

  return (
    <div className="mx-auto max-w-6xl space-y-4 p-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Candidates</h1>
        <p className="text-sm text-slate-500">Everyone who has applied to your jobs.</p>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search by name or email"
            className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          />
        </div>
        <select
          value={query.jobId}
          onChange={(event) => updateFilter("jobId", event.target.value ? Number(event.target.value) : "")}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
        >
          <option value="">All jobs</option>
          {jobs.map((job) => <option key={job.id} value={job.id}>{job.title}</option>)}
        </select>
        <input
          type="number"
          min={0}
          max={100}
          value={query.minScore}
          onChange={(event) => updateFilter("minScore", event.target.value ? Number(event.target.value) : "")}
          placeholder="Min score"
          className="w-24 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center text-sm text-slate-500 shadow-sm">
          Loading candidates…
        </div>
      ) : (
        <>
          <CandidatesTable candidates={data?.items ?? []} />
          {data && (
            <Pagination
              page={data.page}
              totalPages={data.total_pages}
              total={data.total}
              pageSize={data.page_size}
              onPageChange={(page) => setQuery((current) => ({ ...current, page }))}
            />
          )}
        </>
      )}
    </div>
  );
}

function CandidatesTable({ candidates }: { candidates: Candidate[] }) {
  if (candidates.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-slate-200 bg-white py-16 shadow-sm">
        <p className="text-sm font-medium text-slate-900">No candidates match these filters</p>
        <p className="text-sm text-slate-500">Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              {["Candidate", "Applications", "Best score", "Avg score", "Last applied", "Action"].map((label) => (
                <th key={label} className="px-6 py-3 text-left text-sm font-medium text-slate-500">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {candidates.map((candidate) => (
              <tr key={candidate.id} className="border-b border-slate-100 transition-colors hover:bg-slate-50">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-medium text-slate-900">{candidate.name}</span>
                    {candidate.name !== candidate.email && <span className="text-sm text-slate-500">{candidate.email}</span>}
                  </div>
                </td>
                <td className="px-6 py-3 text-left text-sm font-medium text-slate-700">{candidate.applications_count}</td>
                <td className="px-6 py-3 text-left text-sm font-medium"><ScoreBadge score={candidate.best_score} /></td>
                <td className="px-6 py-3 text-left text-sm font-medium"><ScoreBadge score={candidate.avg_score} /></td>
                <td className="px-6 py-3 text-left text-sm font-medium text-slate-700">{new Date(candidate.last_applied_at).toLocaleDateString()}</td>
                <td className="px-6 py-3 text-left text-sm font-medium">
                  <Link
                    href={`/recruiter/candidates/${candidate.id}`}
                    className="inline-flex rounded-lg p-2 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
                    title="View candidate"
                    aria-label={`View ${candidate.name}`}
                  >
                    <Eye className="h-4 w-4" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
