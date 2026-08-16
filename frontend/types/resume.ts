export type PersonalInformationData = {
  full_name: string;
  job_title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
};

export type ExperienceItem = {
  job_title: string;
  company: string;
  location: string;
  start_date: string;
  end_date: string;
  current: boolean;
  description: string;
};

export type EducationItem = {
  degree: string;
  institution: string;
  location: string;
  start_year: string;
  end_year: string;
  description: string;
};

export type ProjectItem = {
  name: string;
  description: string;
  technologies: string;
  url: string;
  github: string;
};

export type CertificationItem = {
  name: string;
  organization: string;
  date: string;
  url: string;
};

export type CVData = {
  personal: PersonalInformationData;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
};
 export type ResumeResponse = {
  id: number;
  source: string;
  template: string;
  parsed_data: CVData;
  analysis_result: unknown;
  optimized_resume: CVData | null;
  optimized_analysis_result: unknown;
  generated_pdf: string | null;
  job_description: string | null;
};