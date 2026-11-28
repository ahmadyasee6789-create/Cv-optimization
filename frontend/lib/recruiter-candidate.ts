import { apiUrl, httpJson } from "@/lib/http";
import {
  CandidateFiltersState,
  CandidateDetails,
  CandidateNote,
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

export function getRecruiterCandidateNotes(candidateId: number): Promise<CandidateNote[]> {
  return httpJson<CandidateNote[]>(apiUrl(`/recruiter/candidates/${candidateId}/notes`));
}

export function createRecruiterCandidateNote(candidateId: number, note: string): Promise<CandidateNote> {
  return httpJson<CandidateNote>(apiUrl(`/recruiter/candidates/${candidateId}/notes`), {
    method: "POST",
    body: { note },
  });
}

export function deleteRecruiterCandidateNote(candidateId: number, noteId: number): Promise<void> {
  return httpJson<void>(apiUrl(`/recruiter/candidates/${candidateId}/notes/${noteId}`), {
    method: "DELETE",
  });
}
