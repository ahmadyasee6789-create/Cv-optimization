type PersonalInformation = {
  full_name: string;
  job_title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
};

type ExperienceItem = {
  job_title: string;
  company: string;
  location: string;
  start_date: string;
  end_date: string;
  current: boolean;
  description: string;
};

type EducationItem = {
  degree: string;
  institution: string;
  location: string;
  start_year: string;
  end_year: string;
  description: string;
};

type ProjectItem = {
  name: string;
  description: string;
  technologies: string;
  url: string;
  github: string;
};

type CertificationItem = {
  name: string;
  organization: string;
  date: string;
  url: string;
};

type ModernTemplateProps = {
  personal: PersonalInformation;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
};

export default function ResumeTemplate({
  personal,
  summary,
  experience,
  education,
  skills,
  projects,
  certifications,
}: ModernTemplateProps) {
  return (
    <div className="mx-auto w-full max-w-[800px] bg-white p-10 text-gray-900 shadow-xl">

      {/* Header */}
      <header className="border-b pb-6 text-center">
        <h1 className="text-3xl font-bold tracking-wide">
          {personal.full_name || "Your Name"}
        </h1>

        <p className="mt-2 text-lg font-medium text-gray-600">
          {personal.job_title || "Professional Title"}
        </p>

        <div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-gray-500">
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.location && <span>{personal.location}</span>}
        </div>

        <div className="mt-2 flex justify-center gap-4 text-sm text-blue-600">
          {personal.linkedin && (
            <span>{personal.linkedin}</span>
          )}

          {personal.github && (
            <span>{personal.github}</span>
          )}
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mt-6">
          <SectionTitle title="Professional Summary" />

          <p className="mt-3 text-sm leading-6 text-gray-700">
            {summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mt-6">
          <SectionTitle title="Experience" />

          <div className="mt-4 space-y-5">
            {experience.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between gap-4">
                  <div>
                    <h3 className="font-semibold">
                      {item.job_title}
                    </h3>

                    <p className="text-sm text-gray-600">
                      {item.company}
                      {item.location && ` • ${item.location}`}
                    </p>
                  </div>

                  <p className="whitespace-nowrap text-sm text-gray-500">
                    {item.start_date} -{" "}
                    {item.current ? "Present" : item.end_date}
                  </p>
                </div>

                {item.description && (
                  <p className="mt-2 whitespace-pre-line text-sm leading-6 text-gray-700">
                    {item.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mt-6">
          <SectionTitle title="Education" />

          <div className="mt-4 space-y-4">
            {education.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between gap-4">
                  <div>
                    <h3 className="font-semibold">
                      {item.degree}
                    </h3>

                    <p className="text-sm text-gray-600">
                      {item.institution}
                      {item.location && ` • ${item.location}`}
                    </p>
                  </div>

                  <p className="whitespace-nowrap text-sm text-gray-500">
                    {item.start_year} - {item.end_year}
                  </p>
                </div>

                {item.description && (
                  <p className="mt-2 text-sm leading-6 text-gray-700">
                    {item.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mt-6">
          <SectionTitle title="Skills" />

          <div className="mt-3 flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="rounded-md bg-gray-100 px-3 py-1 text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mt-6">
          <SectionTitle title="Projects" />

          <div className="mt-4 space-y-4">
            {projects.map((project, index) => (
              <div key={index}>
                <h3 className="font-semibold">
                  {project.name}
                </h3>

                {project.technologies && (
                  <p className="mt-1 text-sm font-medium text-gray-600">
                    {project.technologies}
                  </p>
                )}

                {project.description && (
                  <p className="mt-1 text-sm leading-6 text-gray-700">
                    {project.description}
                  </p>
                )}

                <div className="mt-1 flex gap-3 text-sm text-blue-600">
                  {project.url && <span>{project.url}</span>}
                  {project.github && <span>{project.github}</span>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section className="mt-6">
          <SectionTitle title="Certifications" />

          <div className="mt-4 space-y-3">
            {certifications.map((certification, index) => (
              <div
                key={index}
                className="flex justify-between gap-4"
              >
                <div>
                  <h3 className="font-semibold">
                    {certification.name}
                  </h3>

                  <p className="text-sm text-gray-600">
                    {certification.organization}
                  </p>
                </div>

                <p className="text-sm text-gray-500">
                  {certification.date}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <h2 className="border-b pb-2 text-sm font-bold uppercase tracking-wider">
      {title}
    </h2>
  );
}