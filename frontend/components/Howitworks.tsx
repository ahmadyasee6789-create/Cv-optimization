const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 bg-white px-4 py-24 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0288d1]" />

            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0288d1]">
              How it works
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-[-0.03em] text-[#07152f] sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
            From upload to{" "}
            <span className="text-[#0288d1]">
              interview-ready
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#60748a] sm:text-lg">
            Four simple steps to understand your CV, improve it, and make it
            ready for the job you're targeting.
          </p>

        </div>

        {/* Steps */}
        <div className="relative mt-20">

          {/* Connecting line */}
          <div className="absolute left-[12%] right-[12%] top-7 hidden h-px bg-gray-200 lg:block" />

          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

            {/* Step 1 */}
            <div className="relative text-center">
              <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0288d1] text-lg font-bold text-white shadow-lg shadow-blue-100">
                1
              </div>

              <h3 className="mt-6 text-lg font-bold text-[#07152f]">
                Upload Your CV
              </h3>

              <p className="mx-auto mt-2 max-w-[230px] text-sm leading-6 text-[#60748a]">
                Upload your PDF or DOCX and keep your existing information
                intact.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative text-center">
              <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-white text-lg font-bold text-[#0288d1] shadow-sm">
                2
              </div>

              <h3 className="mt-6 text-lg font-bold text-[#07152f]">
                Get ATS Analysis
              </h3>

              <p className="mx-auto mt-2 max-w-[230px] text-sm leading-6 text-[#60748a]">
                See your match score, strengths, and exactly what needs
                improvement.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative text-center">
              <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-white text-lg font-bold text-[#0288d1] shadow-sm">
                3
              </div>

              <h3 className="mt-6 text-lg font-bold text-[#07152f]">
                Optimize Your CV
              </h3>

              <p className="mx-auto mt-2 max-w-[230px] text-sm leading-6 text-[#60748a]">
                Improve weak sections and tailor your CV to the role.
              </p>
            </div>

            {/* Step 4 */}
            <div className="relative text-center">
              <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-white text-lg font-bold text-[#0288d1] shadow-sm">
                4
              </div>

              <h3 className="mt-6 text-lg font-bold text-[#07152f]">
                Download
              </h3>

              <p className="mx-auto mt-2 max-w-[230px] text-sm leading-6 text-[#60748a]">
                Export your polished, job-ready CV and start applying.
              </p>
            </div>

          </div>
        </div>

        {/* Optional JD note */}
        <div className="mt-16 flex justify-center">
          <div className="rounded-xl border border-gray-100 bg-gray-50 px-5 py-3 text-center text-sm text-[#60748a]">
            <span className="font-semibold text-[#07152f]">
              Optional:
            </span>{" "}
            Add a job description for a more targeted analysis and
            optimization.
          </div>
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;