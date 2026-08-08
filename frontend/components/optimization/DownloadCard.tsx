type Props = {
  resumeId: number;
};


export default function DownloadCard({ resumeId }: Props) {
  return (
    <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl p-8 text-white">
      <h2 className="text-2xl font-bold mb-2">
        Optimized Resume Ready
      </h2>

      <p className="opacity-90 mb-6">
        Preview or download your ATS-optimized resume.
      </p>

      <div className="flex gap-4">
        <a
          href={`http://localhost:8000/resume/${resumeId}/preview`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-xl bg-white text-violet-700 font-semibold hover:bg-gray-100 transition"
        >
          Preview Resume
        </a>

        <a
          href={`http://localhost:8000/resume/${resumeId}/download`}
          className="px-6 py-3 rounded-xl bg-violet-900 font-semibold hover:bg-violet-950 transition"
        >
          Download PDF
        </a>
        
      </div>
    </div>
  );
}