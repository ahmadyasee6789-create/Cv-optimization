"use client"
import React, { useState } from "react";
import Filedropzone from "./Filedropzone";
import Jobdescription from "./Jobdescription";
// import Optimizationmode from "./Optimizationmode";
import AdditionalExperience from "./AdditionalExperience";

const UploadSection = () => {
  const [resumeId, setResumeId] = useState<number | null>(null);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <div className="space-y-6">
          <Filedropzone
            onUploadSuccess={(data) => setResumeId(data.resume_id)}
          />

          <AdditionalExperience 
          
          />

          {/* <Optimizationmode /> */}
        </div>

        <div>
          <Jobdescription
          resumeId={resumeId}  />
        </div>

      </div>
    </div>
  );
};

export default UploadSection;