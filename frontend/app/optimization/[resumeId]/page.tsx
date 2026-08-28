"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { generateCoverLetter } from "@/lib/cover-letter-api";
import { api } from "@/lib/api";
import CoverLetterModal from "@/components/cover-letter/CoverLetterModal";
import OptimizationHero from "@/components/optimization/OptimizationHero";
import SummaryComparison from "@/components/optimization/SummaryComparison";
import SkillsCard from "@/components/optimization/SkillsCard";
import ProjectsCard from "@/components/optimization/ProjectsCard";
import EducationCard from "@/components/optimization/EducationCard";
import CertificationsCard from "@/components/optimization/CertificationsCard";
import DownloadCard from "@/components/optimization/DownloadCard";
import router from "next/router";
import { ArrowRight, Mail } from "lucide-react";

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
  const [coverLetterOpen, setCoverLetterOpen] =
  useState(false);

const [coverLetterLoading, setCoverLetterLoading] =
  useState(false);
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
    <div className="flex gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50">
        <Mail className="h-5 w-5 text-blue-600" strokeWidth={2} />
      </div>

      <div>
        <span className="mb-1 inline-block text-xs font-medium uppercase tracking-wide text-blue-600">
          Next step
        </span>

        <h2 className="text-lg font-semibold text-gray-900">
          Create your cover letter
        </h2>

        <p className="mt-1 max-w-2xl text-sm text-gray-500">
          Generate a personalized cover letter using your optimized
          resume and job description.
        </p>
      </div>
    </div>

    <button
      onClick={() => setCoverLetterOpen(true)}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-gradient-to-br from-sky-500 to-blue-600 px-5 py-3 text-sm font-medium text-white transition-transform hover:brightness-105 active:scale-[0.98]"
    >
      Generate cover letter
      <ArrowRight className="h-4 w-4" strokeWidth={2} />
    </button>
  </div>
</section>
      <CoverLetterModal
  open={coverLetterOpen}
  onClose={() => setCoverLetterOpen(false)}
  loading={coverLetterLoading}
  onGenerate={async (data) => {
    try {
      setCoverLetterLoading(true);

      const result = await generateCoverLetter(
        resumeId,
        data
      );

      console.log(result);

    } catch (error) {
      console.error(error);
    } finally {
      setCoverLetterLoading(false);
    }
  }}
/>
      </div>

    </main>
  );
}