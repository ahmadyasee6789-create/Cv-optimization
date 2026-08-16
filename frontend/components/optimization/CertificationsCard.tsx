type Certification = {
  name: string;
};

type Props = {
  certifications: Certification[] | string[];
};

export default function CertificationsCard({
  certifications,
}: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-6">
      <h2 className="text-xl font-semibold mb-6 text-gray-900">
        Certifications
      </h2>

      <div className="flex flex-wrap gap-3">
        {certifications.map((cert, index) => (
          <span
            key={index}
            className="px-4 py-2 rounded-full bg-violet-100 text-violet-700 text-sm font-medium"
          >
            {typeof cert === "string" ? cert : cert.name}
          </span>
        ))}
      </div>
    </div>
  );
}