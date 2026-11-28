"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search,
  MapPin,
  Clock,
  DollarSign,
  Briefcase,
  ChevronRight,
  SlidersHorizontal,
  AlertCircle,
} from "lucide-react";
import { getPublicJobs,applyToJob } from "@/lib/job";
import { getMyApplications } from "@/lib/application";
import { Job } from "@/types/job-posting";
import { useAuth } from "@/contexts/AuthContext";
import SignupModal from "@/app/(auth)/components/signupForm";
import ApplyModal from "@/app/(marketing)/jobs/[jobId]/apply/page";

const filters = ["All", "Engineering", "Design", "Marketing", "Support"];

function JobCard({
  job,
  applying,
  applied,
  onApply,
}: {
  job: Job;
  applying: boolean;
  applied: boolean;
  onApply: (job: Job) => void;
}) {
  
  return (
    <div className="group flex items-center justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <a href={`/jobs/${job.id}`} className="flex flex-1 gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <Briefcase className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-[15px] font-semibold text-slate-900 group-hover:text-blue-600">
            {job.title}
          </h3>
          <p className="mt-0.5 text-sm text-slate-500">{job.company_name}</p>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
            {job.location && (
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" /> {job.location}
              </span>
            )}
            {job.description && (
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> {job.description}
              </span>
            )}
            {job.salary_min && (
              <span className="flex items-center gap-1">
                <DollarSign className="h-3.5 w-3.5" /> {job.salary_min} -{" "}
                {job.salary_max}
              </span>
            )}
          </div>
        </div>
      </a>

      <div className="flex shrink-0 items-center gap-3">
       <button
  onClick={() => onApply(job)}
  disabled={applying || applied}
  className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
    applied
      ? "cursor-default bg-green-50 text-green-700"
      : "bg-gradient-to-b from-[#03a9f4] to-[#0288d1] text-white hover:brightness-105"
  }`}
>
  {applying ? "Applying..." : applied ? "✓ Applied" : "Apply"}
</button>
        <a href={`/jobs/${job.id}`}>
          <ChevronRight className="h-4 w-4 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-blue-500" />
        </a>
      </div>
    </div>
  );
}

export default function JobsListPage() {
  const { token, user } = useAuth();

  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
const [applicationError, setApplicationError] =
  useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [query, setQuery] = useState("");

  const [authOpen, setAuthOpen] = useState(false);
  const [applyingJobId, setApplyingJobId] = useState<number | null>(null);
  const [appliedJobIds, setAppliedJobIds] = useState<Set<number>>(new Set());
  const [applyModalJob, setApplyModalJob] = useState<Job | null>(null);

  useEffect(() => {
    getPublicJobs()
      .then(setJobs)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  // If the user just came back from signup with a job pending, reopen the
  // apply modal for it (we can't auto-submit — we still need their cover
  // letter / optimized-CV choice).
  useEffect(() => {
    if (!token || jobs.length === 0) return;
    const pendingId = sessionStorage.getItem("pending_apply_job_id");
    if (pendingId) {
      sessionStorage.removeItem("pending_apply_job_id");
      const job = jobs.find((j) => j.id === Number(pendingId));
      if (job) setApplyModalJob(job);
    }
  }, [token, jobs]);
  useEffect(() => {
  if (!token) {
    setAppliedJobIds(new Set());
    return;
  }

  getMyApplications(token)
    .then((applications) => {
      const ids = new Set<number>(
        applications.map((application: any) => application.job_id)
      );

      setAppliedJobIds(ids);
    })
    .catch((error) => {
      console.error("Failed to fetch applications:", error);
    });
}, [token]);

const submitApplication = async (
  jobId: number,
  data: {
    coverLetter: string;
    useOptimizedCv: boolean;
    resumeFile: File | null;
  }
) => {
  if (!token) return;

  setApplyingJobId(jobId);
  setApplicationError(null);

 try {
  await applyToJob(token, jobId, data);

  setAppliedJobIds((prev) => {
    const next = new Set(prev);
    next.add(jobId);
    return next;
  });

  setApplyModalJob(null);
} catch (error) {
    console.error("Application failed:", error);

    setApplicationError(
      error instanceof Error
        ? error.message
        : "Failed to submit application"
    );
  } finally {
    setApplyingJobId(null);
  }
};

  const handleApplyClick = (job: Job) => {
    if (token) {
      setApplyModalJob(job);
    } else {
      sessionStorage.setItem("pending_apply_job_id", String(job.id));
      setAuthOpen(true);
    }
  };

  const filteredJobs = useMemo(
    () =>
      jobs.filter((job) => {
        const matchesFilter =
          activeFilter === "All" || (job as any).tags?.includes(activeFilter);
        const matchesQuery =
          query.trim() === "" ||
          job.title.toLowerCase().includes(query.toLowerCase()) ||
          job.company_name?.toLowerCase().includes(query.toLowerCase());
        return matchesFilter && matchesQuery;
      }),
    [jobs, activeFilter, query]
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-gradient-to-b from-[#03a9f4] to-[#0288d1] px-8 py-14">
        <div className="mx-auto max-w-5xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            {jobs.length} Open Roles &middot; Updated Daily
          </span>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Find your next role.
          </h1>
          <p className="mt-3 max-w-xl text-lg text-blue-100">
            Every listing here is screened by our own ATS-match tooling, so
            the roles you see are ones you're realistically a fit for.
          </p>

          {/* Search bar */}
          <div className="mt-8 flex flex-col gap-3 rounded-2xl bg-white p-3 shadow-lg sm:flex-row">
            <div className="flex flex-1 items-center gap-2 px-3">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title or company..."
                className="w-full py-2 text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />
            </div>
            <button className="rounded-xl bg-gradient-to-b from-[#03a9f4] to-[#0288d1] px-6 py-3 text-sm font-semibold text-white transition">
              Search Jobs
            </button>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* Body                                                           */}
      {/* ------------------------------------------------------------- */}
      <div className="mx-auto max-w-5xl px-8 py-12">
        {/* Filters */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  activeFilter === filter
                    ? "bg-gradient-to-b from-[#03a9f4] to-[#0288d1] text-white"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-blue-300"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <button className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-700">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            More filters
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div className="space-y-4">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-24 animate-pulse rounded-2xl border border-slate-200 bg-white"
              />
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-5">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
            <div>
              <p className="text-sm font-medium text-red-700">
                Couldn't load jobs right now
              </p>
              <p className="text-sm text-red-500">
                Refresh the page, or check back in a few minutes.
              </p>
            </div>
          </div>
        )}

        {/* Results */}
        {!loading && !error && (
          <>
            <p className="mb-4 text-sm text-slate-500">
              Showing {filteredJobs.length} of {jobs.length} roles
            </p>

            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  applying={applyingJobId === job.id}
                  applied={appliedJobIds.has(job.id)}
                  onApply={handleApplyClick}
                />
              ))}

              {filteredJobs.length === 0 && jobs.length > 0 && (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
                  <p className="text-sm font-medium text-slate-600">
                    No roles match that search
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Try a different keyword or clear your filters
                  </p>
                </div>
              )}

              {jobs.length === 0 && (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
                  <p className="text-sm font-medium text-slate-600">
                    No open roles right now
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Check back soon — new roles get posted every week.
                  </p>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      <SignupModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        redirectTo="/jobs"
      />

      <ApplyModal
        open={!!applyModalJob}
        jobTitle={applyModalJob?.title ?? ""}
        resumeName={user?.resume_filename}
        onClose={() => setApplyModalJob(null)}
        onSubmit={(data) => {
          if (applyModalJob) submitApplication(applyModalJob.id, data);
        }}
        submitting={applyingJobId === applyModalJob?.id}
      />
    </div>
  );
}