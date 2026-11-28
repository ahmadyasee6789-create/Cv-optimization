import { API_BASE_URL, apiUrl, httpJson } from "@/lib/http";

// Backwards-compatible exports for existing feature services.
export const BASE_URL = API_BASE_URL;

type ApiOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
  token?: string;
};

export async function api<T>(endpoint: string, options?: ApiOptions): Promise<T> {
  return httpJson<T>(apiUrl(endpoint), options);
}

export async function uploadFile<T>(endpoint: string, file: File): Promise<T> {
  const formData = new FormData();
  formData.append("file", file);
  return httpJson<T>(apiUrl(endpoint), { method: "POST", body: formData });
}

export async function apiFormData<T>(
  endpoint: string,
  options?: { method?: string; body?: FormData; token?: string }
): Promise<T> {
  return httpJson<T>(apiUrl(endpoint), options);
}
