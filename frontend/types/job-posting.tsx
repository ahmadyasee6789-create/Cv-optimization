export type JobStatus = "open" | "closed";

// Shape the form collects — everything as strings, since that's what inputs give you
export interface JobFormData {
  title: string;
  company_name: string;
  description: string;
  requirements: string;
  location: string;
  salary_min: string;
  salary_max: string;
}

// What the backend actually returns for a job
export interface Job {
  id: number;
  recruiter_id: number;
  title: string;
  company_name: string;
  description: string;
  requirements: string | null;
  location: string | null;
  salary_min: number | null;
  salary_max: number | null;
  status: JobStatus;
  created_at: string;

  // optional aggregate fields — only present if your backend endpoint joins/counts them
  applicant_count?: number;
  shortlisted_count?: number;
}

export interface JobModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: JobFormData) => void;
  loading?: boolean;
  initialData?: Job;
}