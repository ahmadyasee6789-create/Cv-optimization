"use client";

import { useState } from "react";
import { Sparkles, X } from "lucide-react";
import {
  CoverLetterLength,
  CoverLetterTone,
} from "@/types/cover-letter";

interface CoverLetterModalProps {
  open: boolean;
  onClose: () => void;
  onGenerate: (data: {
    tone: CoverLetterTone;
    length: CoverLetterLength;
    company_name: string;
    job_title: string;
    job_description: string;
    additional_message: string;
  }) => void;
  loading?: boolean;
}

const TONES: { value: CoverLetterTone; label: string }[] = [
  { value: "professional", label: "Professional" },
  { value: "confident", label: "Confident" },
  { value: "friendly", label: "Friendly" },
];

const LENGTHS: { value: CoverLetterLength; label: string }[] = [
  { value: "short", label: "Short" },
  { value: "standard", label: "Standard" },
  { value: "detailed", label: "Detailed" },
];

export default function CoverLetterModal({
  open,
  onClose,
  onGenerate,
  loading = false,
}: CoverLetterModalProps) {
  const [tone, setTone] = useState<CoverLetterTone>("professional");
  const [length, setLength] = useState<CoverLetterLength>("standard");
  const [companyName, setCompanyName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [additionalMessage, setAdditionalMessage] = useState("");

  if (!open) return null;

  const handleGenerate = () => {
    if (!jobDescription.trim()) return;

    onGenerate({
      tone,
      length,
      company_name: companyName,
      job_title: jobTitle,
      job_description: jobDescription,
      additional_message: additionalMessage,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white shadow-xl">

        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-200 px-6 py-5">
          <div className="flex gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50">
              <Sparkles className="h-5 w-5 text-blue-600" strokeWidth={2} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Generate cover letter
              </h2>
              <p className="mt-0.5 text-sm text-gray-500">
                Create a personalized cover letter using your resume
                and the job description.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[75vh] space-y-5 overflow-y-auto px-6 py-6">

          {/* Company + Job title */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Company name
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Google"
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Job title
              </label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g. AI Developer"
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          {/* Job Description */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Job description
              <span className="ml-1 text-red-500">*</span>
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here..."
              rows={7}
              className="w-full resize-none rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            <p className="mt-1 text-xs text-gray-500">
              The job description is required to personalize your
              cover letter.
            </p>
          </div>

          {/* Tone */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Tone
            </label>
            <div className="flex gap-2">
              {TONES.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setTone(t.value)}
                  className={`flex-1 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                    tone === t.value
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Length */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Length
            </label>
            <div className="flex gap-2">
              {LENGTHS.map((l) => (
                <button
                  key={l.value}
                  type="button"
                  onClick={() => setLength(l.value)}
                  className={`flex-1 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                    length === l.value
                      ? "border-blue-600 bg-blue-50 text-blue-700"
                      : "border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Additional message */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Additional message
              <span className="ml-1 text-xs text-gray-400">(Optional)</span>
            </label>
            <textarea
              value={additionalMessage}
              onChange={(e) => setAdditionalMessage(e.target.value)}
              placeholder="Anything specific you want the AI to mention?"
              rows={3}
              className="w-full resize-none rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t border-gray-200 px-6 py-4">
          <button
            onClick={onClose}
            disabled={loading}
            className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            onClick={handleGenerate}
            disabled={loading || !jobDescription.trim()}
            className="rounded-lg bg-gradient-to-br from-sky-500 to-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-transform hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate cover letter"}
          </button>
        </div>
      </div>
    </div>
  );
}