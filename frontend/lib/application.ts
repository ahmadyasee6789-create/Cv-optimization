import { api } from "@/lib/api";
import { Application } from "@/types/application";

export async function getMyApplications(
  token: string
): Promise<Application[]> {
  return api<Application[]>("/applications/mine", {
    token,
  });
}

export async function getApplicationById(
  token: string,
  applicationId: number | string
): Promise<Application> {
  return api<Application>(
    `/applications/${applicationId}`,
    {
      token,
    }
  );
}