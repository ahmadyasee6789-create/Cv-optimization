"use client";

import { Loader2, CheckCircle2, BarChart3, Sparkles } from "lucide-react";

const AnalyzingCard = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">

      <div className="w-full max-w-xl rounded-3xl bg-white p-10 shadow-2xl">

        <div className="flex justify-center">
          <Loader2 className="h-16 w-16 animate-spin text-blue-500" />
        </div>

        <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
          Analysing Your CV...
        </h2>

        <div className="mt-10 space-y-6">

          <div className="flex items-center gap-4">
            <CheckCircle2 className="h-8 w-8 text-blue-500" />
            <span className="text-lg text-gray-700">
               Scanning CV & extracting information
            </span>
          </div>

          <div className="flex items-center gap-4">
            <CheckCircle2 className="h-8 w-8 text-blue-500" />
            <span className="text-lg text-gray-700">
              Parsing work experience & skills
            </span>
          </div>

          <div className="flex items-center gap-4">
            <BarChart3 className="h-8 w-8 animate-pulse text-blue-500" />
            <span className="text-lg text-gray-700">
              Running ATS compatibility analysis
            </span>
          </div>

          <div className="flex items-center gap-4 opacity-60">
            <Sparkles className="h-8 w-8 text-yellow-500" />
            <span className="text-lg text-gray-500">
            Preparing your ATS report
            </span>
          </div>

        </div>

      </div>

    </div>
  );
};

export default AnalyzingCard;