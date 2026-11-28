import { api } from "@/lib/api"; // <- use whatever recruiter-application.ts uses
import { CandidateFiltersState, PaginatedCandidates } from "@/types/recruiter-candidate";

export function getRecruiterCandidates(
  params: CandidateFiltersState & { page: number }
): Promise<PaginatedCandidates> {
  const qs = new URLSearchParams({ page: String(params.page) });
  if (params.search.trim()) qs.set("search", params.search.trim());
  if (params.minScore) qs.set("min_score", params.minScore);
  return api(`/recruiter/candidates?${qs.toString()}`);
}