"use client";

import React, { useState,useEffect } from "react";
import { Briefcase, X } from "lucide-react";
import {JobModalProps} from "@/types/job-posting";


export default function JobModal({
  open,
  onClose,
  onSubmit,
  loading = false,
  initialData,
}: JobModalProps) {
  const [title, setTitle] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState("");
  const [location, setLocation] = useState("");
  const [salaryMin, setSalaryMin] = useState("");
  const [salaryMax, setSalaryMax] = useState("");

  
  const isValid = title.trim() && companyName.trim() && description.trim();
  
  const handleSubmit = () => {
    if (!isValid) return;

    onSubmit({
      title,
      company_name: companyName,
      description,
      requirements,
      location,
      salary_min: salaryMin,
      salary_max: salaryMax,
    });
  };
  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title ?? "");
      setCompanyName(initialData.company_name ?? "");
      setDescription(initialData.description ?? "");
      setRequirements(initialData.requirements ?? "");
      setLocation(initialData.location ?? "");
      setSalaryMin(
        initialData.salary_min != null
        ? String(initialData.salary_min)
        : ""
      );
      setSalaryMax(
        initialData.salary_max != null
        ? String(initialData.salary_max)
        : ""
      );
    } else {
      setTitle("");
      setCompanyName("");
      setDescription("");
      setRequirements("");
      setLocation("");
      setSalaryMin("");
      setSalaryMax("");
    }
  }, [initialData, open]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-xl rounded-2xl bg-white shadow-xl">

        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-200 px-6 py-5">
          <div className="flex gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50">
              <Briefcase className="h-5 w-5 text-blue-600" strokeWidth={2} />
            </div>
            <div>
             <h2 className="text-lg font-semibold text-gray-900">
  {initialData ? "Edit job posting" : "New job posting"}
</h2>
              <p className="mt-0.5 text-sm text-gray-500">
                Candidates will see this listing and can apply with their
                optimized resume.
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

          {/* Title + Company */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Job title
                <span className="ml-1 text-red-500">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Frontend Engineer"
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Company name
                <span className="ml-1 text-red-500">*</span>
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Acme Inc."
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          {/* Location + Salary */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-1">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Location
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Remote"
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Salary min
              </label>
              <input
                type="number"
                value={salaryMin}
                onChange={(e) => setSalaryMin(e.target.value)}
                placeholder="60000"
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Salary max
              </label>
              <input
                type="number"
                value={salaryMax}
                onChange={(e) => setSalaryMax(e.target.value)}
                placeholder="90000"
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Description
              <span className="ml-1 text-red-500">*</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Role summary, responsibilities, day-to-day..."
              rows={5}
              className="w-full resize-none rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Requirements */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Requirements
              <span className="ml-1 text-xs text-gray-400">(Optional)</span>
            </label>
            <textarea
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              placeholder="Skills, experience, qualifications..."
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
            onClick={handleSubmit}
            disabled={loading || !isValid}
            className="rounded-lg bg-gradient-to-br from-sky-500 to-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-transform hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Posting..." : "Post job"}
          </button>
        </div>

      </div>
    </div>
  );
}