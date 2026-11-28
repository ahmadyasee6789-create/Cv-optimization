export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

type HttpOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
  token?: string | null;
  auth?: boolean;
};

let refreshInFlight: Promise<string> | null = null;

function storedAccessToken(): string | null {
  return typeof window === "undefined" ? null : localStorage.getItem("token");
}

function detailMessage(value: unknown): string | null {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) {
    const messages = value.map((item) => {
      if (typeof item === "string") return item;
      if (item && typeof item === "object" && "msg" in item) {
        return String((item as { msg: unknown }).msg);
      }
      return JSON.stringify(item);
    });
    return messages.join("; ");
  }
  return value == null ? null : JSON.stringify(value);
}

async function responseError(response: Response): Promise<Error> {
  let body: unknown;
  try {
    body = await response.json();
  } catch {
    // Keep the HTTP status text when the response is not JSON.
  }
  const detail = body && typeof body === "object" && "detail" in body
    ? detailMessage((body as { detail: unknown }).detail)
    : null;
  return new Error(detail || response.statusText || `Request failed (${response.status})`);
}

function serializeBody(body: unknown): BodyInit | undefined {
  if (body === undefined || body === null) return undefined;
  if (
    body instanceof FormData ||
    body instanceof URLSearchParams ||
    typeof body === "string" ||
    body instanceof Blob ||
    body instanceof ArrayBuffer
  ) {
    return body as BodyInit;
  }
  return JSON.stringify(body);
}

function makeHeaders(headers: HeadersInit | undefined, body: unknown, token?: string | null): Headers {
  const result = new Headers(headers);
  if (body !== undefined && body !== null && !(body instanceof FormData) && !result.has("Content-Type")) {
    result.set("Content-Type", "application/json");
  }
  if (token) result.set("Authorization", `Bearer ${token}`);
  else result.delete("Authorization");
  return result;
}

async function refreshAccessToken(): Promise<string> {
  if (refreshInFlight) return refreshInFlight;
  refreshInFlight = (async () => {
    const refreshToken = typeof window === "undefined"
      ? null
      : localStorage.getItem("refresh_token");
    if (!refreshToken) throw new Error("Missing refresh token");

    const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: refreshToken }),
    });
    if (!response.ok) throw await responseError(response);

    const payload = await response.json() as { access_token?: string };
    if (!payload.access_token) throw new Error("Refresh response did not include an access token");
    localStorage.setItem("token", payload.access_token);
    window.dispatchEvent(new CustomEvent("auth:token-refreshed", {
      detail: { accessToken: payload.access_token },
    }));
    return payload.access_token;
  })().finally(() => {
    refreshInFlight = null;
  });
  return refreshInFlight;
}

function clearSessionAndRedirect(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem("token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("account_type");
  localStorage.removeItem("user");
  if (window.location.pathname !== "/login") window.location.assign("/login");
}

async function fetchWithRefresh(url: string, options: HttpOptions = {}): Promise<Response> {
  const { body, headers, token: suppliedToken, auth = true, ...init } = options;
  const requestBody = serializeBody(body);
  const token = auth ? (suppliedToken ?? storedAccessToken()) : null;
  const send = (accessToken: string | null) => fetch(url, {
    ...init,
    headers: makeHeaders(headers, body, accessToken),
    body: requestBody,
  });

  let response = await send(token);
  if (response.status === 401 && token && auth) {
    try {
      // Another request may have completed refresh after this request was
      // sent but before its 401 arrived. Reuse that token instead of issuing
      // a second refresh for the same expired credential.
      const latestToken = storedAccessToken();
      const newToken = latestToken && latestToken !== token
        ? latestToken
        : await refreshAccessToken();
      response = await send(newToken);
      if (response.status === 401) {
        clearSessionAndRedirect();
      }
    } catch {
      clearSessionAndRedirect();
      throw new Error("Session expired");
    }
  }
  return response;
}

export async function httpJson<T>(url: string, options: HttpOptions = {}): Promise<T> {
  const response = await fetchWithRefresh(url, options);
  if (!response.ok) throw await responseError(response);
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export async function httpBlob(url: string, options: HttpOptions = {}): Promise<Blob> {
  const response = await fetchWithRefresh(url, options);
  if (!response.ok) throw await responseError(response);
  return response.blob();
}

export function apiUrl(path: string): string {
  return `${API_BASE_URL}${path}`;
}
