import { X } from "lucide-react";
import { Application } from "@/types/application";
import ApplicationStatusBadge from "./Applicationstatusbadge";

interface ApplicationDetailPanelProps {
  application: Application | null;
  onClose: () => void;
}

export default function ApplicationDetailPanel({
  application,
  onClose,
}: ApplicationDetailPanelProps) {
  if (!application) return null;

  return (
    <div className="fixed inset-0 z-20 flex justify-end bg-slate-900/30">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 className="text-base font-semibold text-slate-900">
            Application details
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          <div className="mb-6">
            <p className="text-lg font-medium text-slate-900">
              {application.candidate.name ?? application.candidate.full_name}
            </p>
            <p className="text-sm text-slate-500">
              {application.candidate.email}
            </p>
          </div>

          <dl className="mb-6 grid grid-cols-2 gap-y-3 text-sm">
            <dt className="text-slate-500">Job</dt>
            <dd className="text-right font-medium text-slate-900">
              {application.job.title}
            </dd>

            <dt className="text-slate-500">Status</dt>
            <dd className="text-right">
              <ApplicationStatusBadge status={application.status} />
            </dd>

            <dt className="text-slate-500">AI Score</dt>
            <dd className="text-right font-medium text-slate-900">
              {application.ai_score ?? "—"}
            </dd>

            <dt className="text-slate-500">Applied</dt>
            <dd className="text-right font-medium text-slate-900">
              {new Date(application.applied_at).toLocaleDateString()}
            </dd>
          </dl>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-slate-900">
              Timeline
            </h3>

            {application.events && application.events.length > 0 ? (
              <ul className="space-y-4">
                {application.events.map((event) => (
                  <li key={event.id} className="flex gap-3">
                    <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-indigo-400" />
                    <div>
                      <p className="text-sm text-slate-700">
                        {event.from_status
                          ? `${event.from_status} → ${event.to_status}`
                          : `Set to ${event.to_status}`}
                      </p>
                      <p className="text-xs text-slate-400">
                        {new Date(event.created_at).toLocaleString()}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-400">No events yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
