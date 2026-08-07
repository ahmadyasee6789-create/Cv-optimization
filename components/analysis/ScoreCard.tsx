import React from "react";
import {
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
} from "lucide-react";

type Props = {
  overallScore: number;
  strengths: number;
  weaknesses: number;
  suggestions: number;
};

const ScoreCard = ({
  overallScore,
  strengths,
  weaknesses,
  suggestions,
}: Props) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

      {/* Overall Score */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <p className="text-sm text-gray-500">Overall Score</p>

        <h2 className="mt-2 text-3xl font-bold text-blue-600">
          {overallScore}%
        </h2>

        <p className="mt-2 text-xs text-gray-500">
          ATS Match
        </p>
      </div>

      {/* Strengths */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Strengths
          </p>

          <CheckCircle2 className="w-5 h-5 text-green-500" />
        </div>

        <h2 className="mt-2 text-3xl font-bold text-green-600">
          {strengths}
        </h2>

        <p className="mt-2 text-xs text-gray-500">
          Positive findings
        </p>

      </div>

      {/* Weaknesses */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Weaknesses
          </p>

          <AlertTriangle className="w-5 h-5 text-red-500" />
        </div>

        <h2 className="mt-2 text-3xl font-bold text-red-600">
          {weaknesses}
        </h2>

        <p className="mt-2 text-xs text-gray-500">
          Areas to improve
        </p>

      </div>

      {/* Suggestions */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Suggestions
          </p>

          <Lightbulb className="w-5 h-5 text-yellow-500" />
        </div>

        <h2 className="mt-2 text-3xl font-bold text-yellow-500">
          {suggestions}
        </h2>

        <p className="mt-2 text-xs text-gray-500">
          AI recommendations
        </p>

      </div>

    </div>
  );
};

export default ScoreCard;