import { ApplicationStatus } from "@/types/application";

const STATUS_STYLES: Record<ApplicationStatus, string> = {
  applied: "bg-slate-100 text-slate-700",
  under_review: "bg-blue-100 text-blue-700",
  screening: "bg-blue-100 text-blue-700",
  screened: "bg-blue-100 text-blue-700",
  shortlisted: "bg-violet-100 text-violet-700",
  interview: "bg-amber-100 text-amber-700",
  interview_scheduled: "bg-amber-100 text-amber-700",
  interview_completed: "bg-amber-100 text-amber-700",
  selected: "bg-teal-100 text-teal-700",
  offer_sent: "bg-indigo-100 text-indigo-700",
  hired: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
  withdrawn: "bg-slate-100 text-slate-500",
};

const STATUS_LABELS: Record<ApplicationStatus, string> = {
  applied: "Applied",
  under_review: "Under review",
  screening: "Screening",
  screened: "Screened",
  shortlisted: "Shortlisted",
  interview: "Interview",
  interview_scheduled: "Interview scheduled",
  interview_completed: "Interview completed",
  selected: "Selected",
  offer_sent: "Offer sent",
  hired: "Hired",
  rejected: "Rejected",
  withdrawn: "Withdrawn",
};

interface ApplicationStatusBadgeProps {
  status: ApplicationStatus;
}

export default function ApplicationStatusBadge({
  status,
}: ApplicationStatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
