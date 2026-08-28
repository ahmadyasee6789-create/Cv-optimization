"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Briefcase, FileText, Star, CalendarCheck } from "lucide-react";

import StatCard from "@/components/recruiter/StatCard";
import RecentJobRow from "@/components/recruiter/RecentJobRow";

import Banner from "@/components/recruiter/banner";
import { getMyJobs } from "@/lib/job";
import { Job } from "@/types/job-posting";
import { useAuth } from "@/contexts/AuthContext";
import AnalyticsChart from "@/components/recruiter/AnalyticsChart";
import StatusDonutChart from "@/components/recruiter/StatusDonutChart";

export default function RecruiterDashboard() {
  const router = useRouter();

  const { user, token, accountType, isLoading } = useAuth();

  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Wait until AuthContext finishes checking localStorage
    if (isLoading) return;

    // Not logged in
    if (!user || !token) {
      router.replace("/");
      return;
    }

    // Logged in but not a recruiter
    if (accountType !== "recruiter") {
      router.replace("/");
      return;
    }

    // Recruiter is authenticated
    getMyJobs(token)
      .then(setJobs)
      .catch((error) => {
        console.error("Failed to load jobs:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [isLoading, user, token, accountType, router]);

  // Don't render protected content while checking auth
  if (isLoading) {
    return <div>Loading...</div>;
  }

  // Prevent protected content from flashing before redirect
  if (!user || !token || accountType !== "recruiter") {
    return null;
  }

  const totalJobs = jobs.length;

  const totalApplications = jobs.reduce(
    (sum, j) => sum + (j.applicant_count ?? 0),
    0
  );

  const totalShortlisted = jobs.reduce(
    (sum, j) => sum + (j.shortlisted_count ?? 0),
    0
  );

  const totalInterviews = jobs.reduce(
    (sum, j) => sum + (j.interview_count ?? 0),
    0
  );

  const openCount = jobs.filter((j) => j.status === "open").length;
  const closedCount = jobs.filter((j) => j.status === "closed").length;

  return (
    <div>
      

      <div className="mx-auto max-w-6xl">
        <Banner user={user} />

        <div className="mt-8 mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={Briefcase}
            value={totalJobs}
            title="Jobs"
            change="+12%"
            trend="up"
            color="indigo"
          />

          <StatCard
            icon={FileText}
            value={totalApplications}
            title="Applications"
            change="+12%"
            trend="up"
            color="violet"
          />

          <StatCard
            icon={Star}
            value={totalShortlisted}
            title="Shortlisted"
            change="+12%"
            trend="up"
            color="teal"
          />

          <StatCard
            icon={CalendarCheck}
            value={totalInterviews}
            title="Interviews"
            change="+12%"
            trend="up"
            color="amber"
          />
        </div>

        <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <StatusDonutChart
            title="Job Status"
            subtitle="Open vs closed postings"
            data={[
              { name: "Open", value: openCount },
              { name: "Closed", value: closedCount },
            ]}
            colors={["#14B8A6", "#94A3B8"]}
          />
          <AnalyticsChart />
        </div>

        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">
          Recent jobs
        </h2>

        {loading && <p className="text-sm text-gray-400">Loading...</p>}

        {!loading && jobs.length === 0 && (
          <p className="text-sm text-gray-400">
            No job postings yet. Create your first one to see activity here.
          </p>
        )}

        <div className="space-y-2">
          {jobs.slice(0, 5).map((job) => (
            <RecentJobRow
              key={job.id}
              id={job.id}
              title={job.title}
              applicantCount={job.applicant_count ?? 0}
            />
          ))}
        </div>
      </div>
    </div>
  );
}