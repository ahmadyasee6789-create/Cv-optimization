import  { useState } from 'react'
import { useRouter } from 'next/navigation';
import AnalyzingCard from '../analysis/AnalyzingCard';
import {api} from "@/lib/api"
type Props = {
  resumeId: number | null;
  jobDescription: string;
};
const Analyzebutton = ({resumeId,jobDescription}:Props) => {
  const router=useRouter();
  const[loading,setLoading]=useState(false)
  const handleAnalyze=async()=>{
    console.log(resumeId);
    if(!resumeId){
      alert("Upload your resume first");
      return;
    }
    setLoading(true);
    try{
      const result=await api(`/resume/${resumeId}/analyze`,
        {
        method:"POST",
        body:{
          job_description:jobDescription,
        },
        }
      )
      router.push(`/analysis/${resumeId}`)

    } catch(error){
      console.error(error);
      alert("Failed to analyze resume")

    }
    finally{
      setLoading(false)
    }

  }
return (
  <>
    {loading && <AnalyzingCard />}

    <div className="mt-5">
      <button
        onClick={handleAnalyze}
        disabled={loading}
        className="w-full py-4 rounded-xl font-bold text-white text-base transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg bg-gradient-to-b from-[#03a9f4] to-[#0288d1]"
      >
        🚀 Run My ATS Analysis →
      </button>
    </div>
  </>
);
}

export default Analyzebutton