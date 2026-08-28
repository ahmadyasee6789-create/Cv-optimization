const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function loginRequest(email: string, password: string) {
  const body = new URLSearchParams();
  body.append("username", email);
  body.append("password", password);

  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  if (!res.ok) throw new Error((await res.json()).detail || "Login failed");
  return res.json() as Promise<{ access_token: string;  refresh_token: string;
  token_type: string; account_type: "candidate" | "recruiter" }>;
}

export async function signupRequest(data: {
  
  email: string;
  password: string;
  full_name?: string;
  account_type: "candidate" | "recruiter";
}) {
  const res = await fetch(`${API_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error((await res.json()).detail || "Signup failed");
  return res.json();
}
export async function getCurrentUser(token: string) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/auth/me`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  

  if (!response.ok) {
    throw new Error("Failed to fetch current user");
  }

  return response.json();
}