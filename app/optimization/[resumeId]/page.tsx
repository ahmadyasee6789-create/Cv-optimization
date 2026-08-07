"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { api } from "@/lib/api";

import OptimizationHero from "@/components/optimization/OptimizationHero";
import SummaryComparison from "@/components/optimization/SummaryComparison";
import SkillsCard from "@/components/optimization/SkillsCard";
import ProjectsCard from "@/components/optimization/ProjectsCard";
// import EducationCard from "@/components/optimization/EducationCard";
// import CertificationsCard from "@/components/optimization/CertificationsCard";
// import DownloadCard from "@/components/optimization/DownloadCard";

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
          `/resume/${resumeId}/optimize`,{
            method:"GET",
          }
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
        //   before={data.parsed_data.summary}
          after={data.optimized_resume.summary}
        />

        <SkillsCard
          skills={data.optimized_resume.skills}
        />

        <ProjectsCard
          projects={data.optimized_resume.projects}
        />

        {/* <EducationCard
          education={data.optimized_resume.education}
        />

        <CertificationsCard
          certifications={data.optimized_resume.certifications}
        />

        <DownloadCard
          pdfUrl={data.pdf}
        /> */}

      </div>

    </main>
  );
}