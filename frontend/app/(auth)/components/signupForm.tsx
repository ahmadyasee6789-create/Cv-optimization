"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X, UserPlus } from "lucide-react";
import { signupRequest, loginRequest, getCurrentUser } from "@/lib/auth";
import { useAuth } from "@/contexts/AuthContext";

interface SignupModalProps {
  open: boolean;
  onClose: () => void;
  onSwitchToLogin?: () => void;
  redirectTo?: string;
}

export default function SignupModal({
  open,
  onClose,
  onSwitchToLogin,
  redirectTo,
}: SignupModalProps) {
  const router = useRouter();
  const { login } = useAuth();
  const[full_name,setFull_name]=useState("")
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState<"candidate" | "recruiter">("candidate");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await signupRequest({  full_name,email, password, account_type: accountType });

      // sign up then immediately log in to get a token
      const { access_token, refresh_token, account_type } = await loginRequest(email, password);
      const user = await getCurrentUser(access_token);
      login(access_token, refresh_token, account_type, user);

      onClose();
      router.push(
        redirectTo || (account_type === "recruiter" ? "/recruiter/dashboard" : "/app/dashboard")
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white shadow-xl">

        <div className="flex items-start justify-between border-b border-gray-200 px-6 py-5">
          <div className="flex gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50">
              <UserPlus className="h-5 w-5 text-blue-600" strokeWidth={2} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Create your account</h2>
              <p className="mt-0.5 text-sm text-gray-500">Free to get started.</p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-6">
          <div className="mb-4 flex gap-2">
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
              type="text"
              value={full_name}
              onChange={(e) => setFull_name(e.target.value)}
              placeholder="Full_name"
              required
              autoFocus
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-black outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              required
              autoFocus
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-black outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-black outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className=" cursor-pointer mt-6 w-full rounded-lg bg-gradient-to-br from-sky-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Sign up"}
          </button>

          <p className="mt-5 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="font-medium text-blue-600 hover:underline cursor-pointer"
            >
              Log in
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
