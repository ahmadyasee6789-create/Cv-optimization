import { apiUrl, httpJson } from "@/lib/http";
import { DashboardSummary, RecentApplication } from "@/types/recruiter-dashboard";

export function getDashboardSummary(): Promise<DashboardSummary> {
  return httpJson<DashboardSummary>(apiUrl("/recruiter/dashboard/summary"));
}

export function getRecentApplications(limit = 5): Promise<RecentApplication[]> {
  return httpJson<RecentApplication[]>(apiUrl(`/recruiter/dashboard/recent?limit=${limit}`));
}