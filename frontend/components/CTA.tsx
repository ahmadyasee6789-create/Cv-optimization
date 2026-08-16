import Link from "next/link"

export default function CTA() {
  return (
    <section className="mx-auto mb-8 max-w-[1120px] rounded-2xl bg-gradient-to-b from-[#03a9f4] to-[#0288d1] px-6 py-10 text-white md:px-10 md:py-10">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-lg">
          <h2 className="text-2xl font-extrabold leading-tight tracking-tight md:text-3xl">
            Create a resume that gets you hired.
          </h2>

          <p className="mt-3 text-sm text-white/80 md:text-base">
            Build a professional, ATS-friendly resume in minutes with
            AI-powered guidance, expert templates, and real-time feedback.
          </p>
        </div>

        <Link
          href="/create_resume"
          className="shrink-0 rounded-xl  bg-white px-6 py-3 text-sm font-semibold text-gray-600 shadow-md transition  md:text-base"
        >
          Create Your Resume
        </Link>
      </div>
    </section>
  );
}