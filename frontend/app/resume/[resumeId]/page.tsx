"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api } from "@/lib/api";
import ResumeTemplate from "@/components/create-resume/ResumeTemplate";

import type { ResumeResponse } from "@/types/resume";

export default function ResumePage() {
  const { resumeId } = useParams<{ resumeId: string }>();

  const [resume, setResume] = useState<ResumeResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!resumeId) return;

    const loadResume = async () => {
      try {
        const result = await api(`/resume/${resumeId}`, {
          method: "GET",
        });

        setResume(result);
      } catch (error) {
        console.error("Failed to load resume:", error);
      } finally {
        setLoading(false);
      }
    };
    loadResume();
  }, [resumeId]);
  const handleDownload = async () => {
 try {
   const response = await fetch(
     `${process.env.NEXT_PUBLIC_API_URL}/resume/${resumeId}/download`
   );

   if (!response.ok) {
     throw new Error("Download failed");
   }

   const blob = await response.blob();

   const url = window.URL.createObjectURL(blob);

   const link = document.createElement("a");
   link.href = url;
   link.download = `resume_${resumeId}.pdf`;
   link.click();

   window.URL.revokeObjectURL(url);
 } catch (error) {
   console.error(error);
 }
};

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Loading resume...</p>
      </div>
    );
  }

  if (!resume) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Resume not found.</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-5xl">

        {/* Actions */}
        <div className="mb-6 flex justify-end">
         <button
  type="button"
  onClick={handleDownload}
  className="rounded-lg bg-[#0288d1] px-6 py-3 font-semibold text-white"
>
  Download PDF
</button>
        </div>

        {/* Resume Preview */}
        {/* Resume Preview */}
<div className="mx-auto max-w-[850px] bg-white shadow-lg">
  <iframe
    src={`${process.env.NEXT_PUBLIC_API_URL}/resume/${resumeId}/preview?template=${resume.template}`}
    className="h-[1123px] w-full border-0"
    title="Resume Preview"
  />
</div>

      </div>
    </main>
  );
}