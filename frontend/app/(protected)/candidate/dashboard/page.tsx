"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  FileText,
  Star,
  CalendarCheck,
  ArrowRight,
  Search,
  Sparkles,
} from "lucide-react";

import { useAuth } from "@/contexts/AuthContext";
import StatCard from "@/components/recruiter/StatCard";
import StatusDonutChart from "@/components/recruiter/StatusDonutChart";
import { getPublicJobs } from "@/lib/job";
import { Job } from "@/types/job-posting";
import { getMyApplications } from "@/lib/application";
interface Application {
  id: number;
  job_id: number;
  status: string;
  applied_at: string;
  job?: {
    title: string;
    company_name: string;
  };
}

export default function CandidateDashboard() {
  const router = useRouter();

  const {
    user,
    token,
    accountType,
    isLoading: authLoading,
  } = useAuth();

  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);

  const [loading, setLoading] = useState(true);

  /*
   * ---------------------------------------------------------
   * AUTH CHECK
   * ---------------------------------------------------------
   */

  useEffect(() => {
    if (authLoading) return;

    if (!user || !token) {
      router.replace("/");
      return;
    }

    if (accountType !== "candidate") {
      router.replace("/");
      return;
    }
  }, [authLoading, user, token, accountType, router]);

  /*
   * ---------------------------------------------------------
   * LOAD DASHBOARD DATA
   * ---------------------------------------------------------
   */

  useEffect(() => {
    if (
      authLoading ||
      !user ||
      !token ||
      accountType !== "candidate"
    ) {
      return;
    }

    const loadDashboard = async () => {
      try {
        setLoading(true);

        /*
         * Public jobs
         *
         * We use this for recommended jobs.
         */
        const publicJobs = await getPublicJobs();

        setJobs(publicJobs);

        /*
         * TODO:
         *
         * Replace this with your real endpoint once
         * you create:
         *
         * GET /applications/mine
         *
         * Example:
         *
         * const myApplications =
         *   await getMyApplications(token);
         *
         * setApplications(myApplications);
         */

        setApplications([]);
      } catch (error) {
        console.error(
          "Failed to load candidate dashboard:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [
    authLoading,
    user,
    token,
    accountType,
  ]);

  /*
   * ---------------------------------------------------------
   * CALCULATE APPLICATION STATS
   * ---------------------------------------------------------
   */

  const applicationStats = useMemo(() => {
    const applied = applications.length;

    const underReview = applications.filter(
      (application) =>
        application.status === "under_review"
    ).length;

    const shortlisted = applications.filter(
      (application) =>
        application.status === "shortlisted"
    ).length;

    const interviews = applications.filter(
      (application) =>
        application.status === "interview"
    ).length;

    return {
      applied,
      underReview,
      shortlisted,
      interviews,
    };
  }, [applications]);

  /*
   * ---------------------------------------------------------
   * RECOMMENDED JOBS
   * ---------------------------------------------------------
   */

  const recommendedJobs = jobs
    .filter((job) => job.status === "open")
    .slice(0, 4);

  /*
   * ---------------------------------------------------------
   * PREVENT FLASH BEFORE AUTH CHECK
   * ---------------------------------------------------------
   */

  if (authLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-gray-400">
          Loading...
        </p>
      </div>
    );
  }

  if (
    !user ||
    !token ||
    accountType !== "candidate"
  ) {
    return null;
  }

  /*
   * ---------------------------------------------------------
   * DASHBOARD
   * ---------------------------------------------------------
   */

  return (
    <div className="mx-auto max-w-6xl">

      {/* =====================================================
          HEADER
          ===================================================== */}

      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <div className="flex items-center gap-2">
            <Sparkles
              className="h-5 w-5 text-[#0288d1]"
              strokeWidth={1.8}
            />

            <span className="text-sm font-medium text-[#0288d1]">
              Candidate Dashboard
            </span>
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900">
            Welcome back, {user.name} 👋
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Track your applications and find your next
            opportunity.
          </p>
        </div>

        <button
          type="button"
          onClick={() => router.push("/jobs")}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0288d1] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0277bd]"
        >
          <Search className="h-4 w-4" />
          Find Jobs
        </button>
      </div>

      {/* =====================================================
          STAT CARDS
          ===================================================== */}

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <StatCard
          icon={FileText}
          value={applicationStats.applied}
          title="Applications"
          change=""
          trend="up"
          color="violet"
        />

        <StatCard
          icon={Briefcase}
          value={applicationStats.underReview}
          title="Under Review"
          change=""
          trend="up"
          color="indigo"
        />

        <StatCard
          icon={Star}
          value={applicationStats.shortlisted}
          title="Shortlisted"
          change=""
          trend="up"
          color="teal"
        />

        <StatCard
          icon={CalendarCheck}
          value={applicationStats.interviews}
          title="Interviews"
          change=""
          trend="up"
          color="amber"
        />

      </div>

      {/* =====================================================
          MAIN CONTENT
          ===================================================== */}

      <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-2">

        {/* APPLICATION STATUS */}

        <StatusDonutChart
          title="Application Status"
          subtitle="Your current application progress"
          data={[
            {
              name: "Applied",
              value: applications.filter(
                (a) => a.status === "applied"
              ).length,
            },
            {
              name: "Under Review",
              value: applicationStats.underReview,
            },
            {
              name: "Shortlisted",
              value: applicationStats.shortlisted,
            },
            {
              name: "Interview",
              value: applicationStats.interviews,
            },
          ]}
          colors={[
            "#0288d1",
            "#6366F1",
            "#14B8A6",
            "#F59E0B",
          ]}
        />

        {/* PROFILE / CV CARD */}

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

          <div className="mb-5 flex items-center justify-between">

            <div>
              <h2 className="text-base font-semibold text-gray-900">
                Career Profile
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Keep your profile ready for applications.
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
              <FileText
                className="h-5 w-5 text-[#0288d1]"
                strokeWidth={1.8}
              />
            </div>

          </div>

          {/* Profile progress */}

          <div className="mb-5">

            <div className="mb-2 flex items-center justify-between">

              <span className="text-sm font-medium text-gray-700">
                Profile completeness
              </span>

              <span className="text-sm font-semibold text-[#0288d1]">
                75%
              </span>

            </div>

            <div className="h-2 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-[#0288d1]"
                style={{ width: "75%" }}
              />
            </div>

          </div>

          <div className="space-y-3">

            <div className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">

              <span className="text-sm text-gray-600">
                Resume
              </span>

              <span className="text-sm font-medium text-green-600">
                Added
              </span>

            </div>

            <div className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">

              <span className="text-sm text-gray-600">
                Profile
              </span>

              <span className="text-sm font-medium text-green-600">
                Complete
              </span>

            </div>

          </div>

          <button
            type="button"
            onClick={() =>
              router.push("/candidate/profile")
            }
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Manage Profile

            <ArrowRight className="h-4 w-4" />
          </button>

        </div>
      </div>

      {/* =====================================================
          RECENT APPLICATIONS
          ===================================================== */}

      <div className="mb-8 rounded-2xl border border-gray-200 bg-white shadow-sm">

        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">

          <div>
            <h2 className="text-base font-semibold text-gray-900">
              Recent Applications
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Keep track of your latest applications.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              router.push("/candidate/applications")
            }
            className="flex items-center gap-1 text-sm font-semibold text-[#0288d1] hover:text-[#0277bd]"
          >
            View all

            <ArrowRight className="h-4 w-4" />
          </button>

        </div>

        <div className="divide-y divide-gray-100">

          {loading && (
            <div className="px-6 py-8 text-center text-sm text-gray-400">
              Loading applications...
            </div>
          )}

          {!loading &&
            applications.length === 0 && (
              <div className="px-6 py-10 text-center">

                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
                  <Briefcase
                    className="h-6 w-6 text-[#0288d1]"
                  />
                </div>

                <h3 className="text-sm font-semibold text-gray-800">
                  No applications yet
                </h3>

                <p className="mx-auto mt-1 max-w-sm text-sm text-gray-500">
                  Start applying to jobs and your
                  applications will appear here.
                </p>

                <button
                  type="button"
                  onClick={() =>
                    router.push("/jobs")
                  }
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0288d1] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0277bd]"
                >
                  Browse Jobs
                  <ArrowRight className="h-4 w-4" />
                </button>

              </div>
            )}

          {!loading &&
            applications.slice(0, 5).map(
              (application) => (
                <button
                  key={application.id}
                  type="button"
                  onClick={() =>
                    router.push(
                      `/candidate/applications/${application.id}`
                    )
                  }
                  className="flex w-full items-center justify-between px-6 py-4 text-left transition hover:bg-gray-50"
                >

                  <div className="flex items-center gap-4">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                      <Briefcase
                        className="h-5 w-5 text-[#0288d1]"
                      />
                    </div>

                    <div>

                      <p className="text-sm font-semibold text-gray-900">
                        {application.job?.title ??
                          "Job Application"}
                      </p>

                      <p className="mt-0.5 text-xs text-gray-500">
                        {application.job?.company_name ??
                          "Company"}
                      </p>

                    </div>

                  </div>

                  <div className="flex items-center gap-4">

                    <div className="text-right">

                      <p className="text-xs text-gray-400">
                        {new Date(
                          application.applied_at
                        ).toLocaleDateString()}
                      </p>

                      <span className="mt-1 inline-block rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium capitalize text-[#0288d1]">
                        {application.status.replace(
                          "_",
                          " "
                        )}
                      </span>

                    </div>

                    <ArrowRight className="h-4 w-4 text-gray-300" />

                  </div>

                </button>
              )
            )}

        </div>
      </div>

      {/* =====================================================
          RECOMMENDED JOBS
          ===================================================== */}

      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">

        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">

          <div>
            <h2 className="text-base font-semibold text-gray-900">
              Recommended Jobs
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Explore open positions that may be a good fit.
            </p>
          </div>

          <button
            type="button"
            onClick={() => router.push("/jobs")}
            className="flex items-center gap-1 text-sm font-semibold text-[#0288d1] hover:text-[#0277bd]"
          >
            Browse all

            <ArrowRight className="h-4 w-4" />
          </button>

        </div>

        <div className="grid grid-cols-1 divide-y divide-gray-100 md:grid-cols-2 md:divide-x md:divide-y-0">

          {recommendedJobs.length === 0 && (
            <div className="col-span-2 px-6 py-10 text-center text-sm text-gray-400">
              No open jobs available right now.
            </div>
          )}

          {recommendedJobs.map((job) => (
            <div
              key={job.id}
              className="flex items-center justify-between gap-4 px-6 py-5"
            >

              <div className="flex min-w-0 items-center gap-3">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50">
                  <Briefcase
                    className="h-5 w-5 text-[#0288d1]"
                  />
                </div>

                <div className="min-w-0">

                  <h3 className="truncate text-sm font-semibold text-gray-900">
                    {job.title}
                  </h3>

                  <p className="mt-0.5 truncate text-xs text-gray-500">
                    {job.company_name}
                  </p>

                  {job.location && (
                    <p className="mt-1 truncate text-xs text-gray-400">
                      {job.location}
                    </p>
                  )}

                </div>

              </div>

              <button
                type="button"
                onClick={() =>
                  router.push(`/jobs/${job.id}`)
                }
                className="shrink-0 rounded-xl border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 transition hover:border-[#0288d1] hover:text-[#0288d1]"
              >
                View
              </button>

            </div>
          ))}

        </div>
      </div>

    </div>
  );
}