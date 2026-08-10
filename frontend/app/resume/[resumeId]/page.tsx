"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api } from "@/lib/api";

export default function ResumePage() {
  const { resumeId } = useParams<{ resumeId: string }>();

  const [resume, setResume] = useState<any>(null);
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
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadResume();
  }, [resumeId]);

  if (loading) {
    return <div>Loading resume...</div>;
  }

  if (!resume) {
    return <div>Resume not found.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-8 text-gray-800 bg-white shadow-md rounded-lg">
      <h1 className="text-3xl font-bold">
        {resume.parsed_data.personal.full_name}
      </h1>

      <p>
        {resume.parsed_data.personal.job_title}
      </p>

      <p>
        {resume.parsed_data.personal.email}
      </p>

      <h2 className="mt-8 text-xl font-bold">
        Professional Summary
      </h2>

      <p>{resume.parsed_data.summary}</p>
    </div>
  );
}