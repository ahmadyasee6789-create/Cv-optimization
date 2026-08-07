"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import ATSScoreCard from "@/components/analysis/ATSScoreCard";
import ScoreCard from "@/components/analysis/ScoreCard";
import BreakdownCard from "@/components/analysis/BreakdownCard";
import StrengthsCard from "@/components/analysis/StrengthsCard";
import WeaknessesCard from "@/components/analysis/WeaknessesCard";
import SuggestionsCard from "@/components/analysis/SuggestionCard";
import { useParams } from "next/navigation";
import OptimizeCard from "@/components/analysis/OptimizedCard";
type AnalysisResponse = {
  analysis: {
    overall_score: number;
    breakdown: {
      contact: number;
      summary: number;
      skills: number;
      experience: number;
      education: number;
      projects: number;
      completeness: number;
    };
    strengths: string[];
    weaknesses: string[];
    suggestions: string[];
  };
};
export default function AnalysisPage() {
    const { resumeId } = useParams<{resumeId: string}>();
    const [analysis,setAnalysis]=useState<any>(null);
    useEffect(()=>{
      const loadAnalysis=async()=>{
        const result=await api<AnalysisResponse>(
            `/resume/${resumeId}/analysis`
        ) 
        setAnalysis(result.analysis);
      }
      loadAnalysis()
    },[resumeId])


   if (!analysis) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      Loading...
    </div>
  );
}

  return (
    
    <main className="min-h-screen bg-gray-50 py-10">
        
      <div className="max-w-6xl mx-auto space-y-6">

        <ATSScoreCard score={analysis.overall_score} />

        <ScoreCard
          overallScore={analysis.overall_score}
          strengths={analysis.strengths.length}
          weaknesses={analysis.weaknesses.length}
          suggestions={analysis.suggestions.length}
        />

        <BreakdownCard breakdown={analysis.breakdown} />

        <StrengthsCard strengths={analysis.strengths} />

        <WeaknessesCard weaknesses={analysis.weaknesses} />

        <SuggestionsCard suggestions={analysis.suggestions} />
        <OptimizeCard />

      </div>
    </main>
  );
}