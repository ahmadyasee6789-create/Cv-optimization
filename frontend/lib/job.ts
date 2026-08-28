import { api, apiFormData } from "@/lib/api";
import { Job, JobFormData } from "@/types/job-posting";

export async function getPublicJobs(): Promise<Job[]> {
  return api<Job[]>("/jobs/");
}

export async function getMyJobs(token: string): Promise<Job[]> {
  return api<Job[]>("/jobs/mine", { token });
}

export async function createJob(
  token: string,
  data: JobFormData
): Promise<Job> {
  return api<Job>("/jobs/", {
    method: "POST",
    token,
    body: {
      title: data.title,
      company_name: data.company_name,
      description: data.description,
      requirements: data.requirements || null,
      location: data.location || null,
      salary_min: data.salary_min
        ? Number(data.salary_min)
        : null,
      salary_max: data.salary_max
        ? Number(data.salary_max)
        : null,
    },
  });
}

export async function updateJob(
  token: string,
  jobId: string | number,
  data: Partial<JobFormData>
): Promise<Job> {
  return api<Job>(`/jobs/${jobId}`, {
    method: "PUT",
    token,
    body: {
      title: data.title,
      company_name: data.company_name,
      description: data.description,
      requirements: data.requirements || null,
      location: data.location || null,
      salary_min: data.salary_min
        ? Number(data.salary_min)
        : null,
      salary_max: data.salary_max
        ? Number(data.salary_max)
        : null,
    },
  });
}

export async function getJobById(
  token: string,
  jobId: string | number
): Promise<Job> {
  return api<Job>(`/jobs/${jobId}`, { token });
}

export async function deleteJob(
  token: string,
  jobId: string | number
): Promise<void> {
  return api<void>(`/jobs/${jobId}`, {
    method: "DELETE",
    token,
  });
}

export async function toggleJobStatus(
  token: string,
  jobId: string | number,
  status: "open" | "closed"
): Promise<Job> {
  return api<Job>(`/jobs/${jobId}/status`, {
    method: "PATCH",
    token,
    body: { status },
  });
}


/* =========================================================
   Apply to Job
   ========================================================= */

export interface ApplyToJobPayload {
  coverLetter: string;
  useOptimizedCv: boolean;
  resumeFile: File | null;
}

export async function applyToJob(
  token: string,
  jobId: string | number,
  data: ApplyToJobPayload
): Promise<void> {
  const formData = new FormData();

  if (data.coverLetter.trim()) {
    formData.append(
      "cover_letter",
      data.coverLetter.trim()
    );
  }

  formData.append(
    "use_optimized_cv",
    String(data.useOptimizedCv)
  );

  if (data.resumeFile) {
    formData.append(
      "resume",
      data.resumeFile
    );
  }

  await apiFormData<void>(
    `/jobs/${jobId}/apply`,
    {
      method: "POST",
      token,
      body: formData,
    }
  );
}