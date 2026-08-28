export const BASE_URL = "http://127.0.0.1:8000";

type ApiOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
  token?: string;
};

export async function api<T>(
  endpoint: string,
  options?: ApiOptions
): Promise<T> {

  const makeRequest = async (token?: string) => {
    return fetch(`${BASE_URL}${endpoint}`, {
      method: options?.method ?? "GET",

      headers: {
        "Content-Type": "application/json",

        ...(token && {
          Authorization: `Bearer ${token}`,
        }),

        ...options?.headers,
      },

      body:
        options?.body !== undefined
          ? JSON.stringify(options.body)
          : undefined,
    });
  };

  // -------------------------
  // 1. First request
  // -------------------------

  let response = await makeRequest(options?.token);

  console.log("[api] initial response", {
    endpoint,
    status: response.status,
    hasRequestToken: Boolean(options?.token),
  });

  // -------------------------
  // 2. Access token expired
  // -------------------------

  if (response.status === 401 && options?.token) {

    console.log("[api] access token rejected; attempting refresh", { endpoint });

    const refreshToken =
      localStorage.getItem("refresh_token");

    console.log("[api] refresh token present", {
      hasRefreshToken: Boolean(refreshToken),
    });

    if (!refreshToken) {
      throw new Error("Session expired");
    }

    // -------------------------
    // 3. Request new access token
    // -------------------------

    const refreshResponse = await fetch(
      `${BASE_URL}/auth/refresh`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          refresh_token: refreshToken,
        }),
      }
    );

    console.log("[api] refresh response", {
      status: refreshResponse.status,
    });

    if (!refreshResponse.ok) {
      console.log("Refresh token expired.");

      localStorage.removeItem("token");
      localStorage.removeItem("refresh_token");

      throw new Error("Session expired");
    }

    const refreshData = await refreshResponse.json();

    console.log("[api] new access token received");

    const newAccessToken = refreshData.access_token;

    // -------------------------
    // 4. Save new access token
    // -------------------------

    localStorage.setItem(
      "token",
      newAccessToken
    );

    window.dispatchEvent(
      new CustomEvent("auth:token-refreshed", {
        detail: { accessToken: newAccessToken },
      })
    );

    // -------------------------
    // 5. Retry original request
    // -------------------------

    response = await makeRequest(
      newAccessToken
    );
  }

  // -------------------------
  // 6. Handle final error
  // -------------------------

  if (!response.ok) {

    const error = await response.json();

    console.error(error);

    throw new Error(
      error.detail || "Request failed"
    );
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
export async function apiFormData<T>(
  endpoint: string,
  options?: {
    method?: string;
    body?: FormData;
    token?: string;
  }
): Promise<T> {
  const makeRequest = async (token?: string) => {
    return fetch(`${BASE_URL}${endpoint}`, {
      method: options?.method ?? "POST",

      headers: {
        // IMPORTANT:
        // Do NOT set Content-Type here.
        // Browser automatically sets:
        // multipart/form-data; boundary=...
        ...(token && {
          Authorization: `Bearer ${token}`,
        }),
      },

      body: options?.body,
    });
  };

  // -------------------------
  // 1. First request
  // -------------------------

  let response = await makeRequest(options?.token);

  console.log("[apiFormData] initial response", {
    endpoint,
    status: response.status,
    hasRequestToken: Boolean(options?.token),
  });

  // -------------------------
  // 2. Access token expired
  // -------------------------

  if (response.status === 401 && options?.token) {
    console.log(
      "[apiFormData] access token rejected; attempting refresh",
      { endpoint }
    );

    const refreshToken = localStorage.getItem("refresh_token");

    if (!refreshToken) {
      throw new Error("Session expired");
    }

    // -------------------------
    // 3. Refresh token
    // -------------------------

    const refreshResponse = await fetch(
      `${BASE_URL}/auth/refresh`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          refresh_token: refreshToken,
        }),
      }
    );

    if (!refreshResponse.ok) {
      localStorage.removeItem("token");
      localStorage.removeItem("refresh_token");

      throw new Error("Session expired");
    }

    const refreshData = await refreshResponse.json();

    const newAccessToken = refreshData.access_token;

    // -------------------------
    // 4. Save new token
    // -------------------------

    localStorage.setItem("token", newAccessToken);

    window.dispatchEvent(
      new CustomEvent("auth:token-refreshed", {
        detail: {
          accessToken: newAccessToken,
        },
      })
    );

    // -------------------------
    // 5. Retry original request
    // -------------------------

    response = await makeRequest(newAccessToken);
  }

  // -------------------------
  // 6. Final error
  // -------------------------

  if (!response.ok) {
    const error = await response.json().catch(() => null);

    console.error(error);

    throw new Error(
      error?.detail || "Request failed"
    );
  }

  // Handle empty response
  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}