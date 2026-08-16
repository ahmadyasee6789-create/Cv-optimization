"use client";

import { Sparkles, CheckCircle2 } from "lucide-react";

type Props = {
  scoreBefore: number;
  scoreAfter: number;
};

export default function OptimizationHero({
  scoreBefore,
  scoreAfter,
}: Props) {
  return (
    <section className="rounded-3xl border border-blue-100 bg-gradient-to-br from-[#EEF9FF] via-[#E8F8FF] to-[#DDF4FF] p-8 shadow-sm">

      <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

        {/* Left */}

        <div className="max-w-2xl">

          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm text-[#0288d1] font-semibold text-sm">

            <Sparkles className="w-4 h-4" />

            AI Resume Optimization

          </div>

          <h1 className="mt-5 text-4xl font-bold text-gray-900">
            Resume Successfully Optimized
          </h1>

          <p className="mt-4 text-gray-600 leading-7">
            We've rewritten your resume to improve ATS compatibility,
            strengthen your professional profile, and better match the
            target job description.
          </p>

          <div className="mt-6 grid sm:grid-cols-2 gap-3 text-gray-700">

            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-green-500 w-5 h-5" />
              <span>Professional Summary Improved</span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-green-500 w-5 h-5" />
              <span>ATS Keywords Added</span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-green-500 w-5 h-5" />
              <span>Experience Rewritten</span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-green-500 w-5 h-5" />
              <span>Formatting Optimized</span>
            </div>

          </div>

        </div>

        {/* Right */}

        <div className="rounded-2xl bg-white p-8 shadow-md min-w-[280px] text-center">

          <p className="text-sm font-semibold text-gray-500">
            ATS Improvement
          </p>

          <div className="mt-5 flex items-center justify-center gap-4">

            <span className="text-4xl font-bold text-red-500">
              {scoreBefore}%
            </span>

            <span className="text-2xl text-gray-400">→</span>

            <span className="text-5xl font-extrabold text-green-500">
              {scoreAfter}%
            </span>

          </div>

          <p className="mt-4 text-sm text-gray-500">
            Optimized using AI recommendations
          </p>

        </div>

      </div>

    </section>
  );
}