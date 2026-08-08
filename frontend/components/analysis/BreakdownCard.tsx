import React from "react";

type Breakdown = {
  contact: number;
  summary: number;
  skills: number;
  experience: number;
  education: number;
  projects: number;
  completeness: number;
};

type Props = {
  breakdown: Breakdown;
};

const maxScores = {
  contact: 10,
  summary: 10,
  skills: 20,
  experience: 25,
  education: 10,
  projects: 15,
  completeness: 10,
};

const labels = {
  contact: "Contact Information",
  summary: "Professional Summary",
  skills: "Skills",
  experience: "Experience",
  education: "Education",
  projects: "Projects",
  completeness: "Resume Completeness",
};

const BreakdownCard = ({ breakdown }: Props) => {
  const sections = Object.keys(breakdown) as (keyof Breakdown)[];

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">
          Score Breakdown
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          See how each section of your resume performed.
        </p>
      </div>

      <div className="space-y-6">

        {sections.map((section) => {
          const value = breakdown[section];
          const max = maxScores[section];
          const percent = (value / max) * 100;

          return (
            <div key={section}>

              <div className="flex items-center justify-between mb-2">

                <span className="text-sm font-medium text-gray-700">
                  {labels[section]}
                </span>

                <span className="text-sm font-semibold text-gray-900">
                  {value} / {max}
                </span>

              </div>

              <div className="h-3 w-full rounded-full bg-gray-200 overflow-hidden">

                <div
                  className={`h-full rounded-full transition-all duration-700
                    ${
                      percent >= 80
                        ? "bg-green-500"
                        : percent >= 60
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                  style={{
                    width: `${percent}%`,
                  }}
                />

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
};

export default BreakdownCard;