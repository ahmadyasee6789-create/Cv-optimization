"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import PersonalInformation from "@/components/create-resume/PersonalInformation";
import ProfessionalSummary from "@/components/create-resume/ProfessionalSummary";
import Experience from "@/components/create-resume/Experience";
import Education from "@/components/create-resume/Education";
import Skills from "@/components/create-resume/Skills";
import Projects from "@/components/create-resume/Projects";
import Certifications from "@/components/create-resume/Certifications";
import ResumeTemplate from "@/components/create-resume/ResumeTemplate";
type CreateResumeResponse = {
  id: number;
  source: string;
  message: string;
};
type PersonalInformationData = {
  full_name: string;
  job_title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
};

type ExperienceItem = {
  job_title: string;
  company: string;
  location: string;
  start_date: string;
  end_date: string;
  current: boolean;
  description: string;
};

type EducationItem = {
  degree: string;
  institution: string;
  location: string;
  start_year: string;
  end_year: string;
  description: string;
};

type ProjectItem = {
  name: string;
  description: string;
  technologies: string;
  url: string;
  github: string;
};

type CertificationItem = {
  name: string;
  organization: string;
  date: string;
  url: string;
};

export default function CreateScratchPage() {
  const router = useRouter();
const [loading, setLoading] = useState(false);
  const [personal, setPersonal] =
    useState<PersonalInformationData>({
      full_name: "",
      job_title: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      github: "",
    });

  const [summary, setSummary] = useState("");

  const [experience, setExperience] = useState<ExperienceItem[]>(
    []
  );

  const [education, setEducation] = useState<EducationItem[]>(
    []
  );

  const [skills, setSkills] = useState<string[]>([]);

  const [projects, setProjects] = useState<ProjectItem[]>([]);

  const [certifications, setCertifications] = useState<
    CertificationItem[]
  >([]);

  const handleCreateResume = async () => {
    setLoading(true);
    const resumeData = {
      personal,
      summary,
      experience,
      education,
      skills,
      projects,
      certifications,
    };
   try{
    const result:CreateResumeResponse=await api("/resume/create",{
      method:"POST",
      body:resumeData,
    })
    router.push(`/resume/${result.id}`);
   }catch(error){
console.error("Failed to create resume",error);
alert("Failed to create resume");
   }finally{
    setLoading(false);
   }
   
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 sm:px-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div className="mx-auto max-w-4xl">
        {/* Header */}

        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
            Create Your Resume
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-gray-600">
            Build a professional resume from scratch. Add your
            information below and we'll handle the rest.
          </p>
        </div>

        <div className="space-y-8">
          <PersonalInformation
            data={personal}
            onChange={setPersonal}
          />

          <ProfessionalSummary
            value={summary}
            onChange={setSummary}
          />

          <Experience
            data={experience}
            onChange={setExperience}
          />

          <Education
            data={education}
            onChange={setEducation}
          />

          <Skills
            data={skills}
            onChange={setSkills}
          />

          <Projects
            data={projects}
            onChange={setProjects}
          />

          <Certifications
            data={certifications}
            onChange={setCertifications}
          />

          <button
            type="button"
            onClick={handleCreateResume}
            className="w-full rounded-xl bg-gradient-to-b from-[#03a9f4] to-[#0288d1] py-4 text-lg font-semibold text-white shadow-lg transition hover:scale-[1.01]"
          >
           
            {loading ? "Creating Resume..." : "Create Resume"}
          </button>
        </div>
      </div>
       <div className="sticky top-8">
    <ResumeTemplate
      personal={personal}
      summary={summary}
      experience={experience}
      education={education}
      skills={skills}
      projects={projects}
      certifications={certifications}
    />
  </div>
    </main>
  );
}