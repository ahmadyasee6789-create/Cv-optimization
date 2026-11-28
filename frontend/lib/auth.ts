import { apiUrl, httpJson } from "@/lib/http";

type SignupResponse = {
  id: number;
  email: string;
  full_name: string | null;
  account_type: "candidate" | "recruiter";
  created_at: string;
};

export async function loginRequest(email: string, password: string) {
  const body = new URLSearchParams();
  body.append("username", email);
  body.append("password", password);

  return httpJson<{ access_token: string; refresh_token: string; token_type: string; account_type: "candidate" | "recruiter" }>(apiUrl("/auth/login"), {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
    auth: false,
  });
}

export async function signupRequest(data: {
  
  email: string;
  password: string;
  full_name?: string;
  account_type: "candidate" | "recruiter";
}) {
  return httpJson<SignupResponse>(apiUrl("/auth/signup"), {
    method: "POST",
    body: data,
    auth: false,
  });
}
export async function getCurrentUser(token: string) {
  const user = await httpJson<{
    id: number;
    name: string | null;
    email: string;
    account_type?: "candidate" | "recruiter";
  }>(apiUrl("/auth/me"), { method: "GET", token });
  return { ...user, name: user.name ?? "" };
}
