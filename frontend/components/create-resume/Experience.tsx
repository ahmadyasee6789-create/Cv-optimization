"use client";

type ExperienceItem = {
  job_title: string;
  company: string;
  location: string;
  start_date: string;
  end_date: string;
  current: boolean;
  description: string;
};

type Props = {
  data: ExperienceItem[];
  onChange: (data: ExperienceItem[]) => void;
};

const emptyExperience: ExperienceItem = {
  job_title: "",
  company: "",
  location: "",
  start_date: "",
  end_date: "",
  current: false,
  description: "",
};

export default function Experience({ data, onChange }: Props) {
  const addExperience = () => {
    onChange([...data, { ...emptyExperience }]);
  };

  const removeExperience = (index: number) => {
    onChange(data.filter((_, i) => i !== index));
  };

  const updateExperience = (
    index: number,
    field: keyof ExperienceItem,
    value: string | boolean
  ) => {
    const updated = [...data];

    updated[index] = {
      ...updated[index],
      [field]: value,
    };

    onChange(updated);
  };

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-600">
          Experience
        </h2>

        <p className="mt-1 text-sm text-gray-900">
          Add your professional work experience.
        </p>
      </div>

      <div className="space-y-6">
        {data.map((experience, index) => (
          <div
            key={index}
            className="rounded-xl border border-gray-200 bg-gray-50 p-5"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-semibold text-gray-600">
                Experience {index + 1}
              </h3>

              <button
                type="button"
                onClick={() => removeExperience(index)}
                className="text-sm font-medium text-red-500 hover:text-red-600"
              >
                Remove
              </button>
            </div>

            <div className="grid gap-5 md:grid-cols-2 text-gray-700">
              <Input
                label="Job Title"
                value={experience.job_title}
                onChange={(value) =>
                  updateExperience(index, "job_title", value)
                }
                placeholder="Software Developer"
              />

              <Input
                label="Company"
                value={experience.company}
                onChange={(value) =>
                  updateExperience(index, "company", value)
                }
                placeholder="Company Name"
              />

              <Input
                label="Location"
                value={experience.location}
                onChange={(value) =>
                  updateExperience(index, "location", value)
                }
                placeholder="Islamabad, Pakistan"
              />

              <div />

              <Input
                label="Start Date"
                type="month"
                value={experience.start_date}
                onChange={(value) =>
                  updateExperience(index, "start_date", value)
                }
              />

              {!experience.current && (
                <Input
                  label="End Date"
                  type="month"
                  value={experience.end_date}
                  onChange={(value) =>
                    updateExperience(index, "end_date", value)
                  }
                />
              )}
            </div>

            <label className="mt-5 flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={experience.current}
                onChange={(e) =>
                  updateExperience(
                    index,
                    "current",
                    e.target.checked
                  )
                }
                className="h-4 w-4"
              />

              I currently work here
            </label>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Description / Achievements
              </label>

              <textarea
                value={experience.description}
                onChange={(e) =>
                  updateExperience(
                    index,
                    "description",
                    e.target.value
                  )
                }
                rows={5}
                placeholder="Describe your responsibilities and achievements..."
                className="w-full resize-none rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addExperience}
        className="mt-6 rounded-xl border border-blue-500 px-5 py-3 font-semibold text-blue-600 transition hover:bg-blue-50"
      >
        + Add Experience
      </button>
    </section>
  );
}

type InputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
};

function Input({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: InputProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </div>
  );
}