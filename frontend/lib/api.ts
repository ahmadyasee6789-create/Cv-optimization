export const BASE_URL = "http://127.0.0.1:8000";

type ApiOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
};

export async function api<T>(
  endpoint: string,
  options?: ApiOptions
): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: options?.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    body:
      options?.body !== undefined
        ? JSON.stringify(options.body)
        : undefined,
  });

  if (!response.ok) {
    const error = await response.json();
    console.error(error);
    throw new Error(error.detail || "Request failed");
  }

  return response.json();
}
export async function uploadFile<T>(
  endpoint: string,
  file: File
): Promise<T> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    console.error(error);
    throw new Error(error.detail || "Upload failed");
  }

  return response.json();
}