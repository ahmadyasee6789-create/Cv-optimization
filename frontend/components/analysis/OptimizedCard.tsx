"use client";
import {useState} from "react"
import { api } from "@/lib/api";
import { ArrowRight, Sparkles, TrendingUp, CheckCircle2 } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import OptimizationCard from "@/components/optimization/OptimizationCard"
const OptimizeCard = () => {
    const [loading, setLoading] = useState(false);
    const { resumeId } = useParams();
    const router = useRouter();
    const handleOptimize=async()=>{
        setLoading(true);
        try{
            const result=await api(`/resume/${resumeId}/optimize`,{
                method:"POST",
            });
            router.push(`/optimization/${resumeId}`)
        }catch(error){
            
            setLoading(false);
            alert("Failed to optimize resume");
        }finally{
          setLoading(false);
        }

    }
  return (
    <section className="rounded-3xl border border-blue-100 bg-gradient-to-br from-[#EEF9FF] via-[#E4F6FF] to-[#D7F0FF] p-8 shadow-sm">

      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

        {/* Left */}
        <div className="max-w-2xl">

          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0288d1] shadow-sm">
            <Sparkles className="h-4 w-4" />
            AI Resume Optimization
          </div>

          <h2 className="mt-5 text-3xl font-bold text-gray-900">
            Increase Your ATS Score
          </h2>

          <p className="mt-3 text-gray-600 leading-7">
            Your analysis identified several improvements. Let our AI rewrite
            your resume to better match ATS systems and the job description.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">

            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span className="text-gray-700">
                Rewrite Professional Summary
              </span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span className="text-gray-700">
                Add Missing ATS Keywords
              </span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span className="text-gray-700">
                Improve Experience Bullets
              </span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span className="text-gray-700">
                Tailor Resume to the Job
              </span>
            </div>

          </div>

        </div>

        {/* Right */}
        <div className="flex flex-col items-center rounded-2xl bg-white p-8 shadow-md">

          <div className="flex items-center gap-2 text-[#0288d1] font-semibold">
            <TrendingUp className="h-5 w-5" />
            Estimated Improvement
          </div>

          <div className="mt-4 flex items-end gap-2">

            <span className="text-4xl font-bold text-red-500">
              76%
            </span>

            <ArrowRight className="h-6 w-6 text-gray-400" />

            <span className="text-5xl font-extrabold text-green-500">
              92%
            </span>

          </div>

          <p className="mt-3 text-center text-sm text-gray-500">
            Typical improvement after AI optimization
          </p>
         { loading && <OptimizationCard/>}
          <button
            onClick={handleOptimize}
            disabled={loading}
            className="
              mt-8
              w-full
              rounded-xl
              bg-gradient-to-b
              from-[#03a9f4]
              to-[#0288d1]
              py-4
              font-semibold
              text-white
              shadow-lg
              transition
              hover:scale-[1.02]
              cursor-pointer
            "
          >
            ✨ Optimize Resume
          </button>


        </div>

      </div>

    </section>
  );
};

export default OptimizeCard;