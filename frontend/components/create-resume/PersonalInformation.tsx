"use client";

type PersonalInformationData = {
  full_name: string;
  job_title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
};

type Props = {
  data: PersonalInformationData;
  onChange: (data: PersonalInformationData) => void;
};

export default function PersonalInformation({
  data,
  onChange,
}: Props) {
  const handleChange = (
    field: keyof PersonalInformationData,
    value: string
  ) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Personal Information
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Tell us about yourself.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Input
          label="Full Name"
          value={data.full_name}
          onChange={(value) => handleChange("full_name", value)}
          placeholder="Ahmad Yaseen"
          required
        />

        <Input
          label="Job Title"
          value={data.job_title}
          onChange={(value) => handleChange("job_title", value)}
          placeholder="Software Developer"
        />

        <Input
          label="Email"
          type="email"
          value={data.email}
          onChange={(value) => handleChange("email", value)}
          placeholder="ahmad@example.com"
          required
        />

        <Input
          label="Phone"
          value={data.phone}
          onChange={(value) => handleChange("phone", value)}
          placeholder="+92 300 1234567"
        />

        <Input
          label="Location"
          value={data.location}
          onChange={(value) => handleChange("location", value)}
          placeholder="Islamabad, Pakistan"
        />

        <Input
          label="LinkedIn"
          value={data.linkedin}
          onChange={(value) => handleChange("linkedin", value)}
          placeholder="linkedin.com/in/username"
        />

        <Input
          label="GitHub"
          value={data.github}
          onChange={(value) => handleChange("github", value)}
          placeholder="github.com/username"
        />
      </div>
    </section>
  );
}

type InputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
};

function Input({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}: InputProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </div>
  );
}