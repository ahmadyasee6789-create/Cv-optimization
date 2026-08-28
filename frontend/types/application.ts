export type ApplicationStatus =
  | "applied"
  | "under_review"
  | "shortlisted"
  | "interview"
  | "rejected"
  | "hired";

export interface ApplicationJob {
  id: number;
  title: string;
  company_name: string;
  location?: string | null;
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
  job?: ApplicationJob | null;
}