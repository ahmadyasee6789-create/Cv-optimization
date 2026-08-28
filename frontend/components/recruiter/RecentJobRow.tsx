import Link from "next/link";
import { Briefcase, ChevronRight } from "lucide-react";

interface RecentJobRowProps {
  id: number;
  title: string;
  applicantCount: number;
}

export default function RecentJobRow({ id, title, applicantCount }: RecentJobRowProps) {
  return (
    <Link
      href={`/recruiter/jobs/${id}/applicants`}
      className="flex items-center justify-between rounded-xl border border-gray-100 bg-white p-4 transition-shadow hover:shadow-sm"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50">
          <Briefcase className="h-4 w-4 text-[#0288d1]" />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-900">{title}</p>
          <p className="text-xs text-gray-500">{applicantCount} applications</p>
        </div>
      </div>
      <ChevronRight className="h-4 w-4 text-gray-300" />
    </Link>
  );
}