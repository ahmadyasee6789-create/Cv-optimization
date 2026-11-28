export interface Candidate {
  id: number;
  name: string;
  email: string;
  applications_count: number;
  best_score: number | null;
  avg_score: number | null;
  last_applied_at: string;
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
  minScore: string;
}