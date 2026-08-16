"use client";

type ProjectItem = {
  name: string;
  description: string;
  technologies: string;
  url: string;
  github: string;
};

type Props = {
  data: ProjectItem[];
  onChange: (data: ProjectItem[]) => void;
};

const emptyProject: ProjectItem = {
  name: "",
  description: "",
  technologies: "",
  url: "",
  github: "",
};

export default function Projects({ data, onChange }: Props) {
  const addProject = () => {
    onChange([...data, { ...emptyProject }]);
  };

  const removeProject = (index: number) => {
    onChange(data.filter((_, i) => i !== index));
  };

  const updateProject = (
    index: number,
    field: keyof ProjectItem,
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
          Projects
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Showcase your most relevant projects.
        </p>
      </div>

      <div className="space-y-6">
        {data.map((project, index) => (
          <div
            key={index}
            className="rounded-xl border border-gray-200 bg-gray-50 p-5"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-semibold text-gray-600">
                Project {index + 1}
              </h3>

              <button
                type="button"
                onClick={() => removeProject(index)}
                className="text-sm font-medium text-red-500"
              >
                Remove
              </button>
            </div>

            <div className="space-y-5 text-gray-700">
              <Input
                label="Project Name"
                value={project.name}
                onChange={(value) =>
                  updateProject(index, "name", value)
                }
                placeholder="CV Optimizer"
              />

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Description
                </label>

                <textarea
                  value={project.description}
                  onChange={(e) =>
                    updateProject(
                      index,
                      "description",
                      e.target.value
                    )
                  }
                  rows={4}
                  placeholder="Describe what you built..."
                  className="w-full resize-none rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <Input
                label="Technologies"
                value={project.technologies}
                onChange={(value) =>
                  updateProject(index, "technologies", value)
                }
                placeholder="Next.js, FastAPI, PostgreSQL"
              />

              <div className="grid gap-5 md:grid-cols-2">
                <Input
                  label="Project URL"
                  value={project.url}
                  onChange={(value) =>
                    updateProject(index, "url", value)
                  }
                  placeholder="https://example.com"
                />

                <Input
                  label="GitHub URL"
                  value={project.github}
                  onChange={(value) =>
                    updateProject(index, "github", value)
                  }
                  placeholder="https://github.com/username/project"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addProject}
        className="mt-6 rounded-xl border border-blue-500 px-5 py-3 font-semibold text-blue-600 hover:bg-blue-50"
      >
        + Add Project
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