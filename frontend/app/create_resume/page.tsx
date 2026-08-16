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
const templates = [
  {
    id: "professional",
    name: "Professional",
    image: "Professional.jpg",
  },
  {
    id: "traditional",
    name: "Traditional",
    image: "Traditional.jpg",
  },
  {
    id: "modern",
    name: "Modern",
    image: "Modern.jpg",
  },
];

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

type CVData = {
  personal: PersonalInformationData;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
};

const initialCVData: CVData = {
  personal: {
    full_name: "",
    job_title: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
  },

  summary: "",

  experience: [],

  education: [],

  skills: [],

  projects: [],

  certifications: [],
};

export default function CreateScratchPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [cvData, setCVData] =
    useState<CVData>(initialCVData);

  const [currentStep, setCurrentStep] = useState(0);
const [template, setTemplate] = useState("ats");
  const steps = [
    "Personal Information",
    "Professional Summary",
    "Experience",
    "Education",
    "Skills",
    "Projects",
    "Certifications",
  ];

  const handleNext = () => {
    setCurrentStep((prev) =>
      Math.min(prev + 1, steps.length - 1)
    );
  };

  const handleBack = () => {
    setCurrentStep((prev) =>
      Math.max(prev - 1, 0)
    );
  };

  const handleCreateResume = async () => {
    setLoading(true);

    try {
      const result: CreateResumeResponse = await api(
        "/resume/create",
        {
          method: "POST",
          body: {
            ...cvData,
            template,
          },
        }
      );

      router.push(`/resume/${result.id}`);
    } catch (error) {
      console.error(
        "Failed to create resume",
        error
      );

      alert("Failed to create resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 sm:px-6">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-2">

        {/* LEFT SIDE - BUILDER */}
        <div>

          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
              Create Your Resume
            </h1>

            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              Build a professional resume from scratch.
              Add your information below and we'll handle
              the rest.
            </p>
          </div>
    

          {/* Step Indicator */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                Step {currentStep + 1} of {steps.length}
              </p>

              <p className="text-sm font-semibold text-gray-700">
                {steps[currentStep]}
              </p>
            </div>

            <div className="mt-4 flex gap-2">
              {steps.map((step, index) => (
                <div
                  key={step}
                  className={`h-2 flex-1 rounded-full ${
                    index <= currentStep
                      ? "bg-[#0288d1]"
                      : "bg-gray-200"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Current Step */}
          <div className="space-y-8">

            {/* STEP 1 */}
            {currentStep === 0 && (
              <PersonalInformation
                data={cvData.personal}
                onChange={(data) =>
                  setCVData((prev) => ({
                    ...prev,
                    personal: data,
                  }))
                }
              />
            )}

            {/* STEP 2 */}
            {currentStep === 1 && (
              <ProfessionalSummary
                value={cvData.summary}
                onChange={(summary) =>
                  setCVData((prev) => ({
                    ...prev,
                    summary,
                  }))
                }
              />
            )}

            {/* STEP 3 */}
            {currentStep === 2 && (
              <Experience
                data={cvData.experience}
                onChange={(experience) =>
                  setCVData((prev) => ({
                    ...prev,
                    experience,
                  }))
                }
              />
            )}

            {/* STEP 4 */}
            {currentStep === 3 && (
              <Education
                data={cvData.education}
                onChange={(education) =>
                  setCVData((prev) => ({
                    ...prev,
                    education,
                  }))
                }
              />
            )}

            {/* STEP 5 */}
            {currentStep === 4 && (
              <Skills
                data={cvData.skills}
                onChange={(skills) =>
                  setCVData((prev) => ({
                    ...prev,
                    skills,
                  }))
                }
              />
            )}

            {/* STEP 6 */}
            {currentStep === 5 && (
              <Projects
                data={cvData.projects}
                onChange={(projects) =>
                  setCVData((prev) => ({
                    ...prev,
                    projects,
                  }))
                }
              />
            )}

            {/* STEP 7 */}
            {currentStep === 6 && (
              <Certifications
                data={cvData.certifications}
                onChange={(certifications) =>
                  setCVData((prev) => ({
                    ...prev,
                    certifications,
                  }))
                }
              />
            )}

          </div>
         
          {/* Navigation */}
          <div className="mt-8 flex justify-between">

            {/* Back */}
            <button
              type="button"
              onClick={handleBack}
              disabled={currentStep === 0}
              className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ← Back
            </button>

            {/* Next / Create */}
            {currentStep < steps.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="rounded-lg bg-[#0288d1] px-6 py-3 font-semibold text-white transition hover:bg-[#0277bd]"
              >
                Next →
              </button>
            ) : (
              <button
                type="button"
                onClick={handleCreateResume}
                disabled={loading}
                className="rounded-lg bg-[#0288d1] px-6 py-3 font-semibold text-white transition hover:bg-[#0277bd] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading
                  ? "Creating..."
                  : "Create Resume"}
              </button>
            )}

          </div>
                   <div className="mt-8 ">
  <h2 className="mb-4 text-sm font-semibold text-gray-700">
    Choose a Resume Template
  </h2>

  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
    {templates.map((item) => {
      const selected = template === item.id;

      return (
        <button
          key={item.id}
          type="button"
          onClick={() => setTemplate(item.id)}
          className={`group overflow-hidden rounded-xl border-2 bg-white text-left transition ${
            selected
              ? "border-[#0288d1] shadow-md"
              : "border-gray-200 hover:border-gray-300 hover:shadow-sm"
          }`}
        >
          {/* Template Image */}
          <div className="relative aspect-[794/1123] overflow-hidden bg-gray-100">
            <img
              src={item.image}
              alt={`${item.name} resume template`}
              className="h-full w-full object-cover object-top"
            />

            {/* Selected check */}
            {selected && (
              <div className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#0288d1] text-sm font-bold text-white shadow">
                ✓
              </div>
            )}
          </div>

          {/* Template name */}
          <div className="flex items-center justify-between p-3">
            <span className="text-sm font-semibold text-gray-800">
              {item.name}
            </span>

            <span
              className={`h-4 w-4 rounded-full border-2 ${
                selected
                  ? "border-[#0288d1] bg-[#0288d1]"
                  : "border-gray-300"
              }`}
            />
          </div>
        </button>
      );
    })}
  </div>
</div>
        </div>
        

        {/* RIGHT SIDE - FIXED PREVIEW */}
        <div className="lg:sticky lg:top-8 lg:self-start">
          <ResumeTemplate cvData={cvData}
          template={template} />
        </div>

      </div>
    </main>
  );
}
