"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ApplicationStatusBadge from "@/components/applications/Applicationstatusbadge";
import ScoreBadge from "@/components/ScoreBadge";
import { getRecruiterCandidate } from "@/lib/recruiter-candidate";
import { CandidateDetails } from "@/types/recruiter-candidate";
import { ApplicationStatus } from "@/types/application";

export default function RecruiterCandidateDetailPage() {
  const { id } = useParams<{ id: string }>();
  const candidateId = Number(id);
  const [data, setData] = useState<CandidateDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      setNotFound(false);
      if (!Number.isInteger(candidateId) || candidateId <= 0) {
        setNotFound(true);
        setLoading(false);
        return;
      }
      try {
        const result = await getRecruiterCandidate(candidateId);
        if (!cancelled) setData(result);
      } catch (err) {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : "Could not load candidate";
          if (message.toLowerCase().includes("candidate not found")) setNotFound(true);
          else setError(message);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [candidateId]);

  return (
    <div className="mx-auto max-w-6xl space-y-4 p-6">
      <Link href="/recruiter/candidates" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-indigo-600">
        <ArrowLeft className="h-4 w-4" /> Back to Candidates
      </Link>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center text-sm text-slate-500 shadow-sm">Loading candidate…</div>
      ) : notFound ? (
        <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center text-sm text-slate-500 shadow-sm">Candidate not found.</div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      ) : data ? (
        <>
          <div>
            <h1 className="text-xl font-semibold text-slate-900">{data.candidate.name}</h1>
            <p className="text-sm text-slate-500">{data.candidate.email}</p>
          </div>

          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-6 py-4">
              <h2 className="text-base font-semibold text-slate-900">Applications</h2>
            </div>
            {data.applications.length === 0 ? (
              <div className="py-16 text-center text-sm text-slate-500">No applications found.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px]">
                  <thead className="border-b border-slate-200 bg-slate-50">
                    <tr>
                      {["Job", "Status", "AI Score", "Applied", "Action"].map((label) => (
                        <th key={label} className="px-6 py-3 text-left text-sm font-medium text-slate-500">{label}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.applications.map((application) => (
                      <tr key={application.id} className="border-b border-slate-100 transition-colors hover:bg-slate-50">
                        <td className="px-6 py-4 text-sm font-medium text-slate-900">{application.job_title}</td>
                        <td className="px-6 py-3 text-sm"><ApplicationStatusBadge status={application.status as ApplicationStatus} /></td>
                        <td className="px-6 py-3 text-sm"><ScoreBadge score={application.ai_score} /></td>
                        <td className="px-6 py-3 text-sm text-slate-700">{new Date(application.applied_at).toLocaleDateString()}</td>
                        <td className="px-6 py-3 text-sm">
                          <Link href={`/recruiter/applications?jobId=${application.job_id}`} className="font-medium text-indigo-600 hover:text-indigo-700">
                            View applications
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      ) : null}
    </div>
  );
}
