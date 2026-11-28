export interface Candidate {
  id: number;
  name: string;
  email: string;
  applications_count: number;
  best_score: number | null;
  avg_score: number | null;
  last_applied_at: string;
}

export interface CandidateApplication {
  id: number;
  job_id: number;
  job_title: string;
  status: string;
  ai_score: number | null;
  ai_recommendation: string | null;
  applied_at: string;
}

export interface CandidateDetails {
  candidate: Pick<Candidate, "id" | "name" | "email">;
  applications: CandidateApplication[];
}

export interface CandidateNote {
  id: number;
  candidate_id: number;
  note: string;
  tags: string[] | null;
  created_at: string;
}

export interface PaginatedCandidates {
  items: Candidate[];
  page: number;
  page_size: number;
  total: number;
  total_pages: number;
}

export interface CandidateFiltersState {
  search: string;
  minScore: number | "";
  jobId: number | "";
  page: number;
}
