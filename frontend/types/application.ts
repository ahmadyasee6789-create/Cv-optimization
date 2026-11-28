export const APPLICATION_STATUSES = [
  "applied", "under_review", "screening", "screened", "shortlisted",
  "interview", "interview_scheduled", "interview_completed", "selected",
  "rejected", "offer_sent", "hired", "withdrawn",
] as const;

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export interface ApplicationJob {
  id: number;
  title: string;
  company_name?: string;
  location?: string | null;
  status?: string;
}

export interface Candidate {
  id: number;
  name?: string;
  full_name?: string;
  email: string;
}

export interface AiAnalysis {
  summary: string;
  skills_match: number;
  experience_match: number;
  education_match: number;
  strengths: string[];
  missing_skills: string[];
  concerns: string[];
}

export interface ApplicationEvent {
  id: number;
  application_id: number;
  performed_by: number | null;
  event_type: string;
  from_status: ApplicationStatus | null;
  to_status: ApplicationStatus | null;
  created_at: string;
}

export interface Interview {
  id: number;
  application_id: number;
  scheduled_at: string;
  status: string;
}

export interface Application {
  id: number;

  job_id: number;
  candidate_id: number;

  resume_url?: string | null;
  resume_filename?: string | null;

  cover_letter?: string | null;

  used_optimized_cv: boolean;

  status: ApplicationStatus;

  applied_at: string;
  updated_at: string;

  /*
   * Optional job information.
   *
   * Useful for:
   * /candidate/applications
   * /candidate/dashboard
   */
  job: ApplicationJob;
  candidate: Candidate;
  ai_screening_status: string | null;
  ai_score: number | null;
  ai_recommendation?: string | null;
  ai_analysis?: AiAnalysis | null;
  ai_screened_at?: string | null;
  interviews?: Interview[];
  events?: ApplicationEvent[];
}

export interface PaginatedApplications {
  items: Application[];
  page: number;
  page_size: number;
  total: number;
  total_pages: number;
}

export interface ApplicationFiltersState {
  search: string;
  status: ApplicationStatus | "";
  jobId: number | "";
  minAiScore: number | "";
  maxAiScore: number | "";
}
