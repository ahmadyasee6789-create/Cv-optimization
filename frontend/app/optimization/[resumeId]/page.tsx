"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { api } from "@/lib/api";

import OptimizationHero from "@/components/optimization/OptimizationHero";
import SummaryComparison from "@/components/optimization/SummaryComparison";
import SkillsCard from "@/components/optimization/SkillsCard";
import ProjectsCard from "@/components/optimization/ProjectsCard";
import EducationCard from "@/components/optimization/EducationCard";
import CertificationsCard from "@/components/optimization/CertificationsCard";
import DownloadCard from "@/components/optimization/DownloadCard";
import router from "next/router";

type Project = {
  title: string;
  description: string;
};

type Education = {
  degree: string;
  institution: string;
  years: string;
};

type Certification = {
  name: string;
};

type OptimizeResponse = {
  before: {
    overall_score: number;
  };

  after: {
    overall_score: number;
  };
   parsed_data: {
    summary: string;
  };
  optimized_resume: {
    summary: string;
    skills: string[];
    projects: Project[];
    education: Education[];
    certifications: Certification[];
  };

  pdf: string;
};

export default function OptimizePage() {
  const { resumeId } = useParams<{ resumeId: string }>();

  const [data, setData] = useState<OptimizeResponse | null>(null);

  useEffect(() => {
    const loadResume = async () => {
      try {
        const result = await api<OptimizeResponse>(
          `/resume/${resumeId}/optimize`,
        );

        setData(result);
      } catch (err) {
        console.error(err);
      }
    };

    if (resumeId) {
      loadResume();
    }
  }, [resumeId]);

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading optimized resume...
      </div>
    );
  }


  return (
    <main className="min-h-screen bg-[#F7FAFC] py-10">

      <div className="max-w-6xl mx-auto space-y-8">

        <OptimizationHero
          scoreBefore={data.before.overall_score}
          scoreAfter={data.after.overall_score}
        /> 

        <SummaryComparison
          before={data.parsed_data.summary}
          after={data.optimized_resume.summary}
        />

        <SkillsCard
          skills={data.optimized_resume.skills}
        />

        <ProjectsCard
          projects={data.optimized_resume.projects}
        />

        <EducationCard
          education={data.optimized_resume.education}
        />
        

        <CertificationsCard
          certifications={data.optimized_resume.certifications}
        />

        <DownloadCard
          resumeId={Number(resumeId)} 
        />
       <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="mb-2 inline-block text-sm font-medium text-blue-600">
              Next Step
            </span>

            <h2 className="text-xl font-semibold text-gray-900">
              Create Your Cover Letter
            </h2>

            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              Generate a personalized cover letter using your optimized
              resume and job description.
            </p>
          </div>

          <button
            type="button"
            onClick={() => router.push(`/resume/${resumeId}/cover-letter`)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
          >
            Generate Cover Letter
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
      </div>

    </main>
  );
}