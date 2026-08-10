"use client";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function ProfessionalSummary({
  value,
  onChange,
}: Props) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Professional Summary
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Write a short introduction about your professional background.
        </p>
      </div>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={6}
        placeholder="Software developer with experience building modern web applications..."
        className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />

      <p className="mt-2 text-right text-xs text-gray-400">
        {value.length} characters
      </p>
    </section>
  );
}