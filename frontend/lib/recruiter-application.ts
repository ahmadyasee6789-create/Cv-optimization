import { apiUrl, httpJson } from "@/lib/http";
import {
  Application,
  ApplicationFiltersState,
  ApplicationStatus,
  PaginatedApplications,
} from "@/types/application";

export interface GetApplicationsParams extends Partial<ApplicationFiltersState> {
  page?: number;
  pageSize?: number;
}

export async function getRecruiterApplications(
  params: GetApplicationsParams
): Promise<PaginatedApplications> {
  const query = new URLSearchParams();
  query.set("page", String(params.page ?? 1));
  query.set("page_size", String(params.pageSize ?? 20));
  if (params.search?.trim()) query.set("search", params.search.trim());
  if (params.status) query.set("status", params.status);
  if (params.jobId) query.set("job_id", String(params.jobId));
  if (params.minAiScore !== undefined && params.minAiScore !== "") {
    query.set("min_ai_score", String(params.minAiScore));
  }
  if (params.maxAiScore !== undefined && params.maxAiScore !== "") {
    query.set("max_ai_score", String(params.maxAiScore));
  }
  return httpJson<PaginatedApplications>(
    apiUrl(`/recruiter/applications?${query.toString()}`)
  );
}

export async function getRecruiterApplication(applicationId: number): Promise<Application> {
  return httpJson<Application>(apiUrl(`/recruiter/applications/${applicationId}`));
}

export async function updateApplicationStatus(
  applicationId: number,
  status: ApplicationStatus
): Promise<Application> {
  return httpJson<Application>(apiUrl(`/recruiter/applications/${applicationId}/status`), {
    method: "PATCH",
    body: { status },
  });
}
