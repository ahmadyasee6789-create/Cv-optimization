"use client";

import { Cpu } from "lucide-react";

type Props = {
  skills: string[];
};

export default function SkillsCard({
  skills,
}: Props) {
  return (
    <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

      <div className="flex items-center gap-2 mb-6">

        <Cpu className="text-[#0288d1]" />

        <h2 className="text-xl font-bold text-gray-900">
          Skills
        </h2>

      </div>

      <div className="flex flex-wrap gap-3">

        {skills.map((skill) => (

          <span
            key={skill}
            className="rounded-full bg-blue-50 border border-blue-100 px-4 py-2 text-sm font-medium text-[#0288d1]"
          >
            {skill}
          </span>

        ))}

      </div>

    </section>
  );
}