"use client";

type CertificationItem = {
  name: string;
  organization: string;
  date: string;
  url: string;
};

type Props = {
  data: CertificationItem[];
  onChange: (data: CertificationItem[]) => void;
};

const emptyCertification: CertificationItem = {
  name: "",
  organization: "",
  date: "",
  url: "",
};

export default function Certifications({
  data,
  onChange,
}: Props) {
  const addCertification = () => {
    onChange([...data, { ...emptyCertification }]);
  };

  const removeCertification = (index: number) => {
    onChange(data.filter((_, i) => i !== index));
  };

  const updateCertification = (
    index: number,
    field: keyof CertificationItem,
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
          Certifications
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Add relevant professional certifications.
        </p>
      </div>

      <div className="space-y-6">
        {data.map((certification, index) => (
          <div
            key={index}
            className="rounded-xl border border-gray-200 bg-gray-50 p-5"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-semibold text-gray-600">
                Certification {index + 1}
              </h3>

              <button
                type="button"
                onClick={() => removeCertification(index)}
                className="text-sm font-medium text-red-500"
              >
                Remove
              </button>
            </div>

            <div className="grid gap-5 md:grid-cols-2 text-gray-700">
              <Input
                label="Certification Name"
                value={certification.name}
                onChange={(value) =>
                  updateCertification(index, "name", value)
                }
                placeholder="AWS Certified Developer"
              />

              <Input
                label="Issuing Organization"
                value={certification.organization}
                onChange={(value) =>
                  updateCertification(
                    index,
                    "organization",
                    value
                  )
                }
                placeholder="Amazon Web Services"
              />

              <Input
                label="Date"
                type="month"
                value={certification.date}
                onChange={(value) =>
                  updateCertification(index, "date", value)
                }
              />

              <Input
                label="Credential URL"
                value={certification.url}
                onChange={(value) =>
                  updateCertification(index, "url", value)
                }
                placeholder="https://..."
              />
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addCertification}
        className="mt-6 rounded-xl border border-blue-500 px-5 py-3 font-semibold text-blue-600 hover:bg-blue-50"
      >
        + Add Certification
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