"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signupRequest, loginRequest, getCurrentUser } from "@/lib/auth";
import { useAuth } from "@/contexts/AuthContext";

export default function SignupPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState<"candidate" | "recruiter">("candidate");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await signupRequest({ email, password, account_type: accountType });
      const { access_token, refresh_token, account_type } = await loginRequest(email, password);
      const user = await getCurrentUser(access_token);
      login(access_token, refresh_token, account_type, user);
      router.push(account_type === "recruiter" ? "/recruiter/dashboard" : "/app/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-sky-400 to-blue-500 px-4 py-16">
      <div className="w-full max-w-md">
        <div className="mb-6 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            Join in under a minute
          </span>
        </div>

        <h1 className="mb-2 text-center text-3xl font-extrabold leading-tight text-white sm:text-4xl">
          Create your account
        </h1>
        <p className="mb-8 text-center text-sm text-sky-50">
          Optimize your resume or start posting jobs — free to get started.
        </p>

        <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-xl sm:p-8">
          <div className="mb-5 flex gap-2">
            {(["candidate", "recruiter"] as const).map((type) => (
              <button
                type="button"
                key={type}
                onClick={() => setAccountType(type)}
                className={`flex-1 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                  accountType === type
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                {type === "candidate" ? "I'm job hunting" : "I'm hiring"}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              required
              className=" text-black w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              className=" text-black w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full rounded-lg bg-gradient-to-br from-sky-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white transition-transform hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Sign up"}
          </button>

          <p className="mt-5 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <a href="/login" className="font-medium text-blue-600 hover:underline">
              Log in
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
