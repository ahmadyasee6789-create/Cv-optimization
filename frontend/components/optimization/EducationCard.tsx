type Education = {
  degree: string;
  institution: string;
  years: string;
};

type Props = {
  education: Education[];
};

export default function EducationCard({ education }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-6">
      <h2 className="text-xl font-semibold mb-6 text-gray-900">Education</h2>

      <div className="space-y-5">
        {education.map((item, index) => (
          <div
            key={index}
            className="border-l-4 border-violet-500 pl-4"
          >
            <h3 className="font-semibold text-gray-700 text-lg">
              {item.degree}
            </h3>

            <p className="text-gray-600">
              {item.institution}
            </p>

            <p className="text-sm text-gray-600">
              {item.years}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}