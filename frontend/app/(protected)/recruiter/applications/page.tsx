"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  getRecruiterApplications,
  getRecruiterApplication,
  updateApplicationStatus,
} from "@/lib/recruiter-application";
import {
  Application,
  ApplicationFiltersState,
  ApplicationStatus,
  PaginatedApplications,
} from "@/types/application";
import ApplicationFilters from "@/components/applications/ApplicationFilters";
import ApplicationsTable from "@/components/applications/ApplicationsTable";
import Pagination from "@/components/applications/Pagination";
import ApplicationDetailPanel from "@/components/applications/Applicationdetailpanel";

const DEFAULT_FILTERS: ApplicationFiltersState = {
  search: "",
  status: "",
  jobId: "",
  minAiScore: "",
  maxAiScore: "",
};

export default function RecruiterApplicationsPage() {
  const searchParams = useSearchParams();
  const jobIdParam = searchParams.get("jobId");
  const initialJobId: ApplicationFiltersState["jobId"] =
    jobIdParam && /^\d+$/.test(jobIdParam) ? Number(jobIdParam) : "";
  const [viewState, setViewState] = useState({
    filters: { ...DEFAULT_FILTERS, jobId: initialJobId },
    page: 1,
  });
  const { filters, page } = viewState;
  const setFilters = (nextFilters: ApplicationFiltersState) =>
    setViewState({ filters: nextFilters, page: 1 });
  const setPage = (nextPage: number) =>
    setViewState((current) => ({ ...current, page: nextPage }));
  const [data, setData] = useState<PaginatedApplications | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedApplication, setSelectedApplication] =
    useState<Application | null>(null);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  // reset to page 1 whenever filters change
  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const result = await getRecruiterApplications({ ...filters, page });
        if (!cancelled) setData(result);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Something went wrong");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [filters, page]);

  async function handleView(application: Application) {
    try {
      const full = await getRecruiterApplication(application.id);
      setSelectedApplication(full);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load application");
    }
  }

  async function handleStatusChange(
    application: Application,
    status: ApplicationStatus
  ) {
    if (status === application.status) return;

    setUpdatingId(application.id);
    const previous = data;

    // optimistic update
    setData((current) =>
      current
        ? {
            ...current,
            items: current.items.map((item) =>
              item.id === application.id ? { ...item, status } : item
            ),
          }
        : current
    );

    try {
      await updateApplicationStatus(application.id, status);
    } catch (err) {
      setData(previous ?? null);
      setError(err instanceof Error ? err.message : "Could not update status");
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-4 p-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Applications</h1>
        <p className="text-sm text-slate-500">
          Review and manage candidates across your open roles.
        </p>
      </div>

      <ApplicationFilters filters={filters} onChange={setFilters} />

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center text-sm text-slate-500 shadow-sm">
          Loading applications…
        </div>
      ) : (
        <>
          <ApplicationsTable
            applications={data?.items ?? []}
            onView={handleView}
            onStatusChange={handleStatusChange}
            updatingId={updatingId}
          />

          {data && (
            <Pagination
              page={data.page}
              totalPages={data.total_pages}
              total={data.total}
              pageSize={data.page_size}
              onPageChange={setPage}
            />
          )}
        </>
      )}

      <ApplicationDetailPanel
        application={selectedApplication}
        onClose={() => setSelectedApplication(null)}
      />
    </div>
  );
}
