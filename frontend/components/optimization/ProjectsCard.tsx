"use client";

import { FolderGit2 } from "lucide-react";

type Project = {
  title: string;
  description: string;
};

type Props = {
  projects: Project[];
};

export default function ProjectsCard({
  projects,
}: Props) {
  return (
    <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

      <div className="flex items-center gap-2 mb-6">

        <FolderGit2 className="text-[#0288d1]" />

        <h2 className="text-xl font-bold text-gray-900">
          Projects
        </h2>

      </div>

      <div className="space-y-5">

        {projects.map((project, index) => (

          <div
            key={index}
            className="rounded-xl border border-gray-200 p-5"
          >

            <h3 className="font-semibold text-lg text-gray-700">
              {project.title}
            </h3>

            <p className="mt-2 text-gray-600 leading-7">
              {project.description}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}