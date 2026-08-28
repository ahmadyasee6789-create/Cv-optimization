import { Job } from "@/types/job-posting";
import { Eye, Pencil, Trash2, Lock, LockOpen } from "lucide-react";

interface JobsTableProps {
  jobs: Job[];
  onView: (job: Job) => void;
  onEdit: (job: Job) => void;
  onDelete: (job: Job) => void;
  onToggleStatus: (job: Job) => void; // opens/closes the job
}

export default function JobsTable({
  jobs,
  onView,
  onEdit,
  onDelete,
  onToggleStatus,
}: JobsTableProps) {
  return (
    <div className="overflow-hidden bg-white rounded-2xl border border-slate-200 shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead className="border-b border-slate-200 bg-slate-50">
            <tr>
              <th className="text-sm px-6 py-3 text-left font-medium text-slate-500">Job Title</th>
              <th className="text-sm px-6 py-3 text-left font-medium text-slate-500">Description</th>
              <th className="text-sm px-6 py-3 text-left font-medium text-slate-500">Applicants</th>
              <th className="text-sm px-6 py-3 text-left font-medium text-slate-500">Status</th>
              <th className="text-sm px-6 py-3 text-left font-medium text-slate-500">Posted</th>
              <th className="text-sm px-6 py-3 text-left font-medium text-slate-500">Action</th>
            </tr>
          </thead>

          <tbody>
            {jobs.map((job) => (
              <tr
                key={job.id}
                className="border-b border-slate-100 transition-colors hover:bg-slate-50"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                   
                    <span className="font-medium text-slate-900">{job.title}</span>
                  </div>
                </td>

                <td className="text-sm px-6 py-3 text-left font-medium">{job.description}</td>

                <td className="text-sm px-6 py-3 text-left font-medium">
                  {job.applicants_count}
                </td>

                <td className="text-sm px-6 py-3 text-left font-medium">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                      job.status === "open"
                        ? "bg-green-100 text-green-700"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {job.status}
                  </span>
                </td>

                <td className="text-sm px-6 py-3 text-left font-medium">
                  {new Date(job.created_at).toLocaleDateString()}
                </td>

                <td className="text-sm px-6 py-3 text-left font-medium">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onView(job)}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
                      title="View"
                    >
                      <Eye className="h-4 w-4" />
                    </button>

                    <button
                      onClick={() => onEdit(job)}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-violet-50 hover:text-violet-600"
                      title="Edit"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>

                    <button
                      onClick={() => onToggleStatus(job)}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-amber-50 hover:text-amber-600"
                      title={job.status === "open" ? "Close job" : "Open job"}
                    >
                      {job.status === "open" ? (
                        <Lock className="h-4 w-4" />
                      ) : (
                        <LockOpen className="h-4 w-4" />
                      )}
                    </button>

                    <button
                      onClick={() => onDelete(job)}
                      className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}