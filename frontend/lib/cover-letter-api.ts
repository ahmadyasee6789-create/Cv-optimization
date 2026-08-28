import {
  CoverLetterRequest,
  CoverLetterResponse,
} from "@/types/cover-letter";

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

  if (data.additional_message) {
    params.append("additional_message", data.additional_message);
  }

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/resume/${resumeId}/cover-letter?${params.toString()}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Failed to generate cover letter");
  }

  return response.json();
}