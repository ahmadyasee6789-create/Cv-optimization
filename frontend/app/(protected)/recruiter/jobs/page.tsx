// app/(protected)/recruiter/jobs/page.tsx
"use client";

import { useEffect, useState } from "react";
import { Briefcase, Plus, Search, Loader2 } from "lucide-react";
import {
  getMyJobs,
  createJob,
  getJobById,
  updateJob,
  deleteJob,
  toggleJobStatus,
} from "@/lib/job";
import { Job } from "@/types/job-posting";
import JobModal from "@/components/recruiter/job/JobModal";
import JobsTable from "@/components/recruiter/job/JobsTable";
import { useAuth } from "@/contexts/AuthContext";
import JobDetailsModal from "@/components/recruiter/job/JobDetailsModal";

type StatusFilter = "all" | "open" | "closed";

export default function RecruiterJobsPage() {
  const { token } = useAuth();

  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [createOpen, setCreateOpen] = useState(false);
  const [creating, setCreating] = useState(false);

  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [saving, setSaving] = useState(false);

  const [deletingJob, setDeletingJob] = useState<Job | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [search, setSearch] = useState("");

  const [viewingJob, setViewingJob] = useState<Job | null>(null);
  const [viewLoading, setViewLoading] = useState(false);

  const loadJobs = async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      setJobs(await getMyJobs(token));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  const handleView = async (job: Job) => {
    if (!token) return;
    setViewLoading(true);
    setError(null);
    try {
      const fullJob = await getJobById(token, job.id);
      setViewingJob(fullJob);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load job details");
    } finally {
      setViewLoading(false);
    }
  };

  const handleReset = () => {
    setSearch("");
    setStatusFilter("all");
  };

  useEffect(() => {
    loadJobs();
  }, [token]);

  const handleCreate = async (data: Parameters<typeof createJob>[1]) => {
    if (!token) return;
    setCreating(true);
    try {
      await createJob(token, data);
      setCreateOpen(false);
      loadJobs();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create job");
    } finally {
      setCreating(false);
    }
  };

  const handleUpdate = async (data: Parameters<typeof updateJob>[2]) => {
    if (!token || !editingJob) return;
    setSaving(true);
    try {
      await updateJob(token, editingJob.id, data);
      setEditingJob(null);
      loadJobs();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update job");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteConfirmed = async () => {
    if (!token || !deletingJob) return;
    setDeleting(true);
    try {
      await deleteJob(token, deletingJob.id);
      setDeletingJob(null);
      loadJobs();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete job");
    } finally {
      setDeleting(false);
    }
  };

  const handleToggleStatus = async (job: Job) => {
    if (!token) return;
    // optimistic update
    setJobs((prev) =>
      prev.map((j) =>
        j.id === job.id ? { ...j, status: j.status === "open" ? "closed" : "open" } : j
      )
    );
    try {
      await toggleJobStatus(token, job.id, job.status === "open" ? "closed" : "open");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update status");
      loadJobs(); // revert on failure
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesStatus = statusFilter === "all" || job.status === statusFilter;
    const matchesSearch =
      !search.trim() ||
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company_name.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const hasActiveFilters = search.trim() !== "" || statusFilter !== "all";

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Jobs</h1>
          <p className="mt-1 text-sm text-gray-500">
            All your job postings in one place.
          </p>
        </div>

        <button
          onClick={() => setCreateOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#0288d1] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0277bd]"
        >
          <Plus className="h-4 w-4" />
          New job
        </button>
      </div>

      {/* Filters — single search + status toggle */}
      <div className="mb-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title or company"
              className="w-full rounded-lg border border-gray-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-[#0288d1] focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              {(["all", "open", "closed"] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium capitalize transition-colors ${
                    statusFilter === status
                      ? "bg-blue-50 text-[#0288d1]"
                      : "text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            {hasActiveFilters && (
              <button
                onClick={handleReset}
                className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading && (
        <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center text-sm text-gray-500">
          Loading your jobs...
        </div>
      )}

      {!loading && filteredJobs.length === 0 && !error && (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center">
          <Briefcase className="mx-auto h-8 w-8 text-gray-300" />
          <p className="mt-3 text-sm text-gray-500">
            {jobs.length === 0
              ? "No job postings yet. Create your first one to start receiving applicants."
              : "No jobs match your search or filter."}
          </p>
        </div>
      )}

      {!loading && filteredJobs.length > 0 && (
        <JobsTable
          jobs={filteredJobs}
          onView={handleView}
          onEdit={(job) => setEditingJob(job)}
          onDelete={(job) => setDeletingJob(job)}
          onToggleStatus={handleToggleStatus}
        />
      )}

      {/* Create modal */}
      <JobModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onSubmit={handleCreate}
        loading={creating}
      />

      {/* Edit modal — reuse the same JobModal, pre-filled */}
      <JobModal
        open={!!editingJob}
        initialData={editingJob ?? undefined}
        onClose={() => setEditingJob(null)}
        onSubmit={handleUpdate}
        loading={saving}
      />

      <JobDetailsModal
        open={!!viewingJob}
        job={viewingJob}
        onClose={() => setViewingJob(null)}
      />

      {/* Loading overlay while a job's full details are being fetched */}
      {viewLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20">
          <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-lg">
            <Loader2 className="h-4 w-4 animate-spin text-[#0288d1]" />
            <span className="text-sm text-gray-600">Loading job details...</span>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {deletingJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900">Delete job</h3>
            <p className="mt-2 text-sm text-gray-500">
              Are you sure you want to delete <strong>{deletingJob.title}</strong>? This
              can't be undone.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setDeletingJob(null)}
                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirmed}
                disabled={deleting}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}