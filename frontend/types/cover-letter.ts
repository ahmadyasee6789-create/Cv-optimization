export type CoverLetterTone =
  | "professional"
  | "confident"
  | "friendly";

export type CoverLetterLength =
  | "short"
  | "standard"
  | "detailed";

export interface CoverLetterRequest {
  tone?: CoverLetterTone;
  length?: CoverLetterLength;
  company_name?: string;
  job_title?: string;
   job_description?: string;
  additional_message?: string;
}

export interface CoverLetterResponse {
  resume_id: number;
  cover_letter: string;
}