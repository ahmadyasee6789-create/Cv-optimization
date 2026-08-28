"use client";

import React, { useRef, useState } from "react";
import { X, FileText, Sparkles, Upload, AlertCircle } from "lucide-react";

interface ApplyModalProps {
  open: boolean;
  jobTitle: string;
  /** Existing resume on file, e.g. from the candidate's profile. Shown until they pick a new one. */
  resumeName?: string;
  onClose: () => void;
  onSubmit: (data: {
    coverLetter: string;
    useOptimizedCv: boolean;
    resumeFile: File | null;
  }) => void;
  submitting?: boolean;
}

const ACCEPTED_TYPES = ".pdf,.doc,.docx";
const ACCEPTED_MIME = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const MAX_SIZE_MB = 5;

export default function ApplyModal({
  open,
  jobTitle,
  resumeName,
  onClose,
  onSubmit,
  submitting = false,
}: ApplyModalProps) {
  const [coverLetter, setCoverLetter] = useState("");
  const [useOptimizedCv, setUseOptimizedCv] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const hasResume = !!resumeFile || !!resumeName;
  const displayName = resumeFile?.name ?? resumeName;
  const displaySize = resumeFile
    ? `${(resumeFile.size / (1024 * 1024)).toFixed(1)} MB`
    : null;

  const validateAndSetFile = (file: File) => {
    const isAcceptedType =
      ACCEPTED_MIME.includes(file.type) ||
      /\.(pdf|doc|docx)$/i.test(file.name);

    if (!isAcceptedType) {
      setFileError("Please upload a PDF, DOC, or DOCX file.");
      return;
    }
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setFileError(`File is too large — max ${MAX_SIZE_MB}MB.`);
      return;
    }

    setFileError(null);
    setResumeFile(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // reset so picking the same file again still fires onChange
    if (file) validateAndSetFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) validateAndSetFile(file);
  };

  const canSubmit = hasResume && !submitting;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <p className="text-xs font-medium text-slate-400">Apply for</p>
            <h2 className="text-lg font-semibold text-slate-900">{jobTitle}</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 px-6 py-6">
          {/* Resume */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Resume
            </label>

            <input
              ref={fileInputRef}
              type="file"
              accept={ACCEPTED_TYPES}
              onChange={handleFileInputChange}
              className="hidden"
            />

            {hasResume ? (
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <FileText className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-700">
                      {displayName}
                    </p>
                    {displaySize && (
                      <p className="text-xs text-slate-400">{displaySize}</p>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="shrink-0 text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Change Resume
                </button>
              </div>
            ) : (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-8 text-center transition ${
                  dragActive
                    ? "border-[#0288d1] bg-blue-50"
                    : "border-slate-200 bg-slate-50 hover:border-slate-300"
                }`}
              >
                <Upload className="h-5 w-5 text-slate-400" />
                <p className="text-sm font-medium text-slate-600">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-slate-400">
                  PDF, DOC, or DOCX — up to {MAX_SIZE_MB}MB
                </p>
              </div>
            )}

            {fileError && (
              <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5" />
                {fileError}
              </p>
            )}
          </div>

          {/* Cover letter */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Cover Letter{" "}
              <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <textarea
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              placeholder="Write your cover letter..."
              rows={5}
              className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#0288d1] focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Optimized CV toggle */}
          <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
            <input
              type="checkbox"
              checked={useOptimizedCv}
              onChange={(e) => setUseOptimizedCv(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0288d1] focus:ring-[#0288d1]"
            />
            <span className="text-sm text-slate-600">
              <span className="flex items-center gap-1.5 font-medium text-slate-800">
                <Sparkles className="h-3.5 w-3.5 text-[#0288d1]" />
                Use optimized CV
              </span>
              Automatically tailor your resume's keywords to this job before
              submitting.
            </span>
          </label>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
          {!hasResume ? (
            <p className="text-xs text-slate-400">Upload a resume to continue</p>
          ) : (
            <span />
          )}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              onClick={() =>
                onSubmit({ coverLetter, useOptimizedCv, resumeFile })
              }
              disabled={!canSubmit}
              className="rounded-xl bg-gradient-to-r from-[#0288d1] to-[#0277bd] px-6 py-2.5 text-sm font-semibold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Submitting..." : "Submit Application"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}