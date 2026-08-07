import React from "react";
import { TrendingUp } from "lucide-react";

type Props = {
  score: number;
};

const ATSScoreCard = ({ score }: Props) => {
  const getStatus = () => {
    if (score >= 80)
      return {
        label: "Excellent Match",
        color: "text-green-600",
        bg: "bg-green-100",
      };

    if (score >= 60)
      return {
        label: "Good Match",
        color: "text-yellow-600",
        bg: "bg-yellow-100",
      };

    return {
      label: "Needs Improvement",
      color: "text-red-600",
      bg: "bg-red-100",
    };
  };

  const status = getStatus();

  return (
    <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-8">

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">
            ATS Match Score
          </p>

          <h2 className="text-3xl font-bold text-gray-900 mt-1">
            {score}%
          </h2>
        </div>

        <div className={`p-4 rounded-full ${status.bg}`}>
          <TrendingUp className={`w-8 h-8 ${status.color}`} />
        </div>
      </div>

      <div className="mt-6">

        <div className="w-full h-3 rounded-full bg-gray-200 overflow-hidden">

          <div
            className={`h-full rounded-full transition-all duration-700 ${
              score >= 80
                ? "bg-green-500"
                : score >= 60
                ? "bg-yellow-500"
                : "bg-red-500"
            }`}
            style={{
              width: `${score}%`,
            }}
          />

        </div>

      </div>

      <div className="mt-5 flex items-center justify-between">

        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${status.bg} ${status.color}`}
        >
          {status.label}
        </span>

        <span className="text-sm text-gray-500">
          Overall Resume Score
        </span>

      </div>

      <div className="mt-6 rounded-xl bg-gray-50 p-4">

        <p className="text-sm text-gray-700 leading-6">

          {score >= 80 &&
            "Excellent! Your resume is highly ATS-friendly. A few small improvements can further increase your interview chances."}

          {score >= 60 &&
            score < 80 &&
            "Your resume performs well, but there are some missing keywords and improvements that could significantly boost your ATS score."}

          {score < 60 &&
            "Your resume requires significant improvements. Optimizing keywords, experience descriptions, and formatting can greatly improve your chances."}

        </p>

      </div>

    </div>
  );
};

export default ATSScoreCard;