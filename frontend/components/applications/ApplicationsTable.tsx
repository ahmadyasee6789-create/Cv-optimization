import { Eye } from "lucide-react";
import { Application, ApplicationStatus } from "@/types/application";
import StatusUpdateMenu from "./Statusupdatemenu";

interface ApplicationsTableProps {
  applications: Application[];
  onView: (application: Application) => void;
  onStatusChange: (application: Application, status: ApplicationStatus) => void;
  updatingId?: number | null;
}

export default function ApplicationsTable({
  applications,
  onView,
  onStatusChange,
  updatingId,
}: ApplicationsTableProps) {
  if (applications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-slate-200 bg-white py-16 shadow-sm">
        <p className="text-sm font-medium text-slate-900">
          No applications match these filters
        </p>
        <p className="text-sm text-slate-500">
          Try adjusting your search or filters.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-slate-500">
                Candidate
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-slate-500">
                Job
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-slate-500">
                AI Score
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-slate-500">
                Status
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-slate-500">
                Applied
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-slate-500">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {applications.map((application) => (
              <tr
                key={application.id}
                className="border-b border-slate-100 transition-colors hover:bg-slate-50"
              >
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-medium text-slate-900">
                      {application.candidate.name ?? application.candidate.full_name}
                    </span>
                    <span className="text-sm text-slate-500">
                      {application.candidate.email}
                    </span>
                  </div>
                </td>

                <td className="px-6 py-3 text-left text-sm font-medium text-slate-700">
                  {application.job.title}
                </td>

                <td className="px-6 py-3 text-left text-sm font-medium">
                  {application.ai_score !== null ? (
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                        application.ai_score >= 75
                          ? "bg-green-100 text-green-700"
                          : application.ai_score >= 50
                          ? "bg-amber-100 text-amber-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {application.ai_score}
                    </span>
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}
                </td>

                <td className="px-6 py-3 text-left text-sm font-medium">
                  <StatusUpdateMenu
                    currentStatus={application.status}
                    onChange={(status) => onStatusChange(application, status)}
                    disabled={updatingId === application.id}
                  />
                </td>

                <td className="px-6 py-3 text-left text-sm font-medium text-slate-700">
                  {new Date(application.applied_at).toLocaleDateString()}
                </td>

                <td className="px-6 py-3 text-left text-sm font-medium">
                  <button
                    onClick={() => onView(application)}
                    className="rounded-lg p-2 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
                    title="View"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
