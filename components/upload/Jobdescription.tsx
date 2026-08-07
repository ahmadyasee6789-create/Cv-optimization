import { useState } from "react";
import Analyzebutton from "./Analyzebutton";
import { Info } from "lucide-react";


type Props={
  resumeId:number | null;
};

const Jobdescription = ({ resumeId }: Props) => {
  const [jobDescription,setJobDescription]=useState("")
  const [loading,setLoading]=useState(false)
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-10 shadow-sm">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-b from-[#03a9f4] to-[#0288d1] text-xs font-bold text-white">
            4
          </span>

          <h3 className="text-xl font-semibold text-gray-900">
            Job Description
          </h3>
        </div>

        <button className="text-sm font-semibold text-[#1677ff] underline">
          Paste from LinkedIn / Indeed
        </button>
      </div>

     

      {/* Textarea */}
      <div >
        <textarea
        value={jobDescription}
        onChange={(e)=>setJobDescription(e.target.value)}
        placeholder='E.g. We are seeking a highly skilled and motivated Digital Marketing Specialist to join our dynamic team. The ideal candidate will have a proven track record in developing and executing successful digital marketing campaigns across various platforms, including social media, email marketing, and search engine optimization (SEO). They should possess strong analytical skills to measure and optimize campaign performance, as well as excellent communication skills to collaborate with cross-functional teams. The Digital Marketing Specialist will be responsible for creating engaging content, managing online advertising budgets, and staying up-to-date with the latest industry trends to drive brand awareness and customer engagement.'
        rows={4}
        className="
w-full
 min-h-[140px]
rounded-lg
border
border-gray-200
p-3
text-sm
text-gray-700
placeholder:text-gray-400
resize-none
outline-none
focus:border-[#03a9f4]
focus:ring-4
focus:ring-[#03a9f4]/10
transition-all
overflow-hidden
"/>
      </div>   

      {/* Button */}
      <div className="mt-6">
        <Analyzebutton
          resumeId={resumeId}
          jobDescription={jobDescription} />
      </div>

      {/* Footer */}
      <p className="mt-2 text-center text-xs text-gray-500">
        Takes ~30 seconds · First download free
      </p>
    </div>
  );
};

export default Jobdescription;