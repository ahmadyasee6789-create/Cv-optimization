"use client";

import { X, MapPin, Building2, Banknote, CircleCheck, CircleX } from "lucide-react";
import { Job } from "@/types/job-posting";

interface JobDetailsModalProps {
  open: boolean;
  job: Job | null;
  loading?: boolean;
  onClose: () => void;
}

export default function JobDetailsModal({
  open,
  job,
  loading = false,
  onClose,
}: JobDetailsModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-100 px-6 py-5">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Job Details
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              View complete information about this job posting.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto px-6 py-6">
          {loading ? (
            <div className="py-12 text-center">
              <div className="mx-auto h-7 w-7 animate-spin rounded-full border-2 border-gray-200 border-t-[#0288d1]" />

              <p className="mt-3 text-sm text-gray-500">
                Loading job details...
              </p>
            </div>
          ) : job ? (
            <div className="space-y-6">
              {/* Job title + status */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {job.title}
                  </h3>

                  <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                    <Building2 className="h-4 w-4" />
                    <span>{job.company_name}</span>
                  </div>
                </div>

                <div>
                  {job.status === "open" ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                      <CircleCheck className="h-3.5 w-3.5" />
                      Open
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600">
                      <CircleX className="h-3.5 w-3.5" />
                      Closed
                    </span>
                  )}
                </div>
              </div>

              {/* Quick information */}
              <div className="grid gap-3 sm:grid-cols-3">
                {/* Company */}
                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Building2 className="h-4 w-4" />
                    <span className="text-xs font-medium">Company</span>
                  </div>

                  <p className="mt-2 text-sm font-medium text-gray-900">
                    {job.company_name || "Not specified"}
                  </p>
                </div>

                {/* Location */}
                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <div className="flex items-center gap-2 text-gray-400">
                    <MapPin className="h-4 w-4" />
                    <span className="text-xs font-medium">Location</span>
                  </div>

                  <p className="mt-2 text-sm font-medium text-gray-900">
                    {job.location || "Not specified"}
                  </p>
                </div>

                {/* Salary */}
                <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Banknote className="h-4 w-4" />
                    <span className="text-xs font-medium">Salary</span>
                  </div>

                  <p className="mt-2 text-sm font-medium text-gray-900">
                    {job.salary_min != null || job.salary_max != null
                      ? `${job.salary_min ?? "—"} - ${job.salary_max ?? "—"}`
                      : "Not specified"}
                  </p>
                </div>
              </div>

              {/* Description */}
              <section>
                <h4 className="text-sm font-semibold text-gray-900">
                  Description
                </h4>

                <div className="mt-2 rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <p className="whitespace-pre-wrap text-sm leading-6 text-gray-600">
                    {job.description || "No description provided."}
                  </p>
                </div>
              </section>

              {/* Requirements */}
              <section>
                <h4 className="text-sm font-semibold text-gray-900">
                  Requirements
                </h4>

                <div className="mt-2 rounded-xl border border-gray-100 bg-gray-50 p-4">
                  {job.requirements ? (
                    <p className="whitespace-pre-wrap text-sm leading-6 text-gray-600">
                      {job.requirements}
                    </p>
                  ) : (
                    <p className="text-sm text-gray-400">
                      No requirements provided.
                    </p>
                  )}
                </div>
              </section>
            </div>
          ) : (
            <div className="py-10 text-center text-sm text-gray-500">
              Job details could not be loaded.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-gray-100 bg-white px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}