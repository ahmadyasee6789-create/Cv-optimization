import {
  CoverLetterRequest,
  CoverLetterResponse,
} from "@/types/cover-letter";
import { apiUrl, httpJson } from "@/lib/http";

export async function generateCoverLetter(
  resumeId: number,
  data: CoverLetterRequest
): Promise<CoverLetterResponse> {
  const params = new URLSearchParams();

  if (data.tone) {
    params.append("tone", data.tone);
  }

  if (data.length) {
    params.append("length", data.length);
  }

  if (data.company_name) {
    params.append("company_name", data.company_name);
  }

  if (data.job_title) {
    params.append("job_title", data.job_title);
  }

  if (data.job_description) {
    params.append("job_description", data.job_description);
  }

  if (data.additional_message) {
    params.append("additional_message", data.additional_message);
  }

  return httpJson<CoverLetterResponse>(
    apiUrl(`/resume/${resumeId}/cover-letter?${params.toString()}`),
    { method: "POST" }
  );
}
