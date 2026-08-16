"use client";

import { useState } from "react";

type Props = {
  data: string[];
  onChange: (data: string[]) => void;
};

export default function Skills({ data, onChange }: Props) {
  const [skill, setSkill] = useState("");

  const addSkill = () => {
    const trimmed = skill.trim();

    if (!trimmed) return;

    if (data.includes(trimmed)) {
      setSkill("");
      return;
    }

    onChange([...data, trimmed]);
    setSkill("");
  };

  const removeSkill = (skillToRemove: string) => {
    onChange(data.filter((item) => item !== skillToRemove));
  };

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Skills
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Add technical and professional skills.
        </p>
      </div>

      <div className="flex gap-3 text-gray-700">
        <input
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addSkill();
            }
          }}
          placeholder="e.g. Python"
          className="flex-1 rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <button
          type="button"
          onClick={addSkill}
          className="rounded-xl bg-blue-600 px-6 font-semibold text-white hover:bg-blue-700"
        >
          Add
        </button>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        {data.map((item) => (
          <div
            key={item}
            className="flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
          >
            {item}

            <button
              type="button"
              onClick={() => removeSkill(item)}
              className="text-blue-500 hover:text-red-500"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}