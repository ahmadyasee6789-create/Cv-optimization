export interface DashboardSummary {
  total_jobs: number;
  open_jobs: number;
  total_applications: number;
  avg_ai_score: number | null;
  applications_by_status: Record<string, number>;
  recent_jobs: RecentJob[];
}
export interface RecentJob {
  id: number;
  title: string;
  status: string;
  applicant_count: number;
}
export interface RecentApplication {
  id: number;
  candidate_name: string;
  candidate_email: string;
  job_title: string;
  status: string;
  ai_score: number | null;
  applied_at: string;
}