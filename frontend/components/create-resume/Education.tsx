"use client";

type EducationItem = {
  degree: string;
  institution: string;
  location: string;
  start_year: string;
  end_year: string;
  description: string;
};

type Props = {
  data: EducationItem[];
  onChange: (data: EducationItem[]) => void;
};

const emptyEducation: EducationItem = {
  degree: "",
  institution: "",
  location: "",
  start_year: "",
  end_year: "",
  description: "",
};

export default function Education({ data, onChange }: Props) {
  const addEducation = () => {
    onChange([...data, { ...emptyEducation }]);
  };

  const removeEducation = (index: number) => {
    onChange(data.filter((_, i) => i !== index));
  };

  const updateEducation = (
    index: number,
    field: keyof EducationItem,
    value: string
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
        <h2 className="text-2xl font-bold text-gray-900">
          Education
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Add your educational background.
        </p>
      </div>

      <div className="space-y-6">
        {data.map((education, index) => (
          <div
            key={index}
            className="rounded-xl border border-gray-200 bg-gray-50 p-5"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-semibold text-gray-600">
                Education {index + 1}
              </h3>

              <button
                type="button"
                onClick={() => removeEducation(index)}
                className="text-sm font-medium text-red-500"
              >
                Remove
              </button>
            </div>

            <div className="grid gap-5 md:grid-cols-2 text-gray-700">
              <Input
                label="Degree"
                value={education.degree}
                onChange={(value) =>
                  updateEducation(index, "degree", value)
                }
                placeholder="BS Computer Science"
              />

              <Input
                label="Institution"
                value={education.institution}
                onChange={(value) =>
                  updateEducation(index, "institution", value)
                }
                placeholder="University Name"
              />

              <Input
                label="Location"
                value={education.location}
                onChange={(value) =>
                  updateEducation(index, "location", value)
                }
                placeholder="Islamabad, Pakistan"
              />

              <div />

              <Input
                label="Start Year"
                value={education.start_year}
                onChange={(value) =>
                  updateEducation(index, "start_year", value)
                }
                placeholder="2021"
              />

              <Input
                label="End Year"
                value={education.end_year}
                onChange={(value) =>
                  updateEducation(index, "end_year", value)
                }
                placeholder="2025"
              />
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Description
              </label>

              <textarea
                value={education.description}
                onChange={(e) =>
                  updateEducation(
                    index,
                    "description",
                    e.target.value
                  )
                }
                rows={3}
                placeholder="Optional details..."
                className="w-full resize-none rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addEducation}
        className="mt-6 rounded-xl border border-blue-500 px-5 py-3 font-semibold text-blue-600 hover:bg-blue-50"
      >
        + Add Education
      </button>
    </section>
  );
}

type InputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

function Input({
  label,
  value,
  onChange,
  placeholder,
}: InputProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </div>
  );
}