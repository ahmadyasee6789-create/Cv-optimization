import { apiUrl, httpJson } from "@/lib/http";
import {
  CandidateFiltersState,
  CandidateDetails,
  PaginatedCandidates,
} from "@/types/recruiter-candidate";

export function getRecruiterCandidates(
  params: CandidateFiltersState
): Promise<PaginatedCandidates> {
  const query = new URLSearchParams({
    page: String(params.page),
    page_size: "20",
  });
  if (params.search.trim()) query.set("search", params.search.trim());
  if (params.minScore !== "") query.set("min_score", String(params.minScore));
  if (params.jobId !== "") query.set("job_id", String(params.jobId));
  return httpJson<PaginatedCandidates>(
    apiUrl(`/recruiter/candidates?${query.toString()}`)
  );
}

export function getRecruiterCandidate(candidateId: number): Promise<CandidateDetails> {
  return httpJson<CandidateDetails>(apiUrl(`/recruiter/candidates/${candidateId}`));
}
