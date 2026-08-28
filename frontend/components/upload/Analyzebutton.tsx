"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AnalyzingCard from "../analysis/AnalyzingCard";
import { api } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

type Props = {
  resumeId: number | null;
  jobDescription: string;
};

const AnalyzeButton = ({ resumeId, jobDescription }: Props) => {
  const router = useRouter();
  const { token, isLoading } = useAuth();

  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    // Wait until AuthContext checks localStorage
    if (isLoading) return;

    // Check authentication
    if (!token) {
      sessionStorage.setItem(
        "pending_analysis",
        JSON.stringify({
          resumeId,
          jobDescription,
        })
      );

      router.push("/login");
      return;
    }

    // Check resume
    if (!resumeId) {
      alert("Upload your resume first");
      return;
    }

    setLoading(true);

    try {
      await api(`/resume/${resumeId}/analyze`, {
        method: "POST",
        body: {
          job_description: jobDescription,
        },
      });

      router.push(`/analysis/${resumeId}`);
    } catch (error) {
      console.error("Resume analysis failed:", error);
      alert("Failed to analyze resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <AnalyzingCard />}

      <div className="mt-5">
        <button
          onClick={handleAnalyze}
          disabled={loading || isLoading}
          className="w-full py-4 rounded-xl font-bold text-white text-base
                     transition-all disabled:opacity-40
                     disabled:cursor-not-allowed shadow-lg
                     bg-gradient-to-b from-[#03a9f4] to-[#0288d1]"
        >
          {loading
            ? "Analyzing..."
            : isLoading
            ? "Checking..."
            : "Run My ATS Analysis →"}
        </button>
      </div>
    </>
  );
};

export default AnalyzeButton;