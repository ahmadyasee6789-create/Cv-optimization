"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Briefcase, FileText, Star, CalendarCheck } from "lucide-react";

import StatCard from "@/components/recruiter/StatCard";
import RecentJobRow from "@/components/recruiter/RecentJobRow";
import Banner from "@/components/recruiter/banner";
import AnalyticsChart from "@/components/recruiter/AnalyticsChart";
import StatusDonutChart from "@/components/recruiter/StatusDonutChart";
import { getDashboardSummary } from "@/lib/recruiter-dashboard";
import { DashboardSummary } from "@/types/recruiter-dashboard";
import { useAuth } from "@/contexts/AuthContext";

export default function RecruiterDashboard() {
  const router = useRouter();
  const { user, token, accountType, isLoading } = useAuth();

  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isLoading) return;

    if (!user || !token || accountType !== "recruiter") {
      router.replace("/");
      return;
    }

    let cancelled = false;

    getDashboardSummary()
      .then((data) => {
        if (!cancelled) setSummary(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load dashboard");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isLoading, user, token, accountType, router]);

  if (isLoading) return <div>Loading...</div>;
  if (!user || !token || accountType !== "recruiter") return null;

  const byStatus = summary?.applications_by_status ?? {};
  const shortlisted = byStatus["shortlisted"] ?? 0;
  const interviews =
    (byStatus["interview_scheduled"] ?? 0) + (byStatus["interview_completed"] ?? 0);

  return (
    <div>
      <div className="mx-auto max-w-6xl">
        <Banner user={user} />

        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="mt-8 mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={Briefcase} value={summary?.total_jobs ?? 0} title="Jobs" color="indigo" />
          <StatCard icon={FileText} value={summary?.total_applications ?? 0} title="Applications" color="violet" />
          <StatCard icon={Star} value={shortlisted} title="Shortlisted" color="teal" />
          <StatCard icon={CalendarCheck} value={interviews} title="Interviews" color="amber" />
        </div>

        <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <StatusDonutChart
            title="Job Status"
            subtitle="Open vs closed postings"
            data={[
              { name: "Open", value: summary?.open_jobs ?? 0 },
              { name: "Closed", value: summary?.closed_jobs ?? 0 },
            ]}
            colors={["#14B8A6", "#94A3B8"]}
          />
          <AnalyticsChart />
        </div>

        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">
          Recent jobs
        </h2>

        {loading && <p className="text-sm text-gray-400">Loading...</p>}

        {!loading && summary?.recent_jobs.length === 0 && (
          <p className="text-sm text-gray-400">
            No job postings yet. Create your first one to see activity here.
          </p>
        )}

        <div className="space-y-2">
          {summary?.recent_jobs.map((job) => (
            <RecentJobRow
              key={job.id}
              id={job.id}
              title={job.title}
              applicantCount={job.applicant_count}
            />
          ))}
        </div>
      </div>
    </div>
  );
}