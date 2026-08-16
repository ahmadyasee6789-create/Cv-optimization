import React from "react";

const features = [
  {
    icon: "🔑",
    title: "Keyword Matching",
    description:
      "Identify important keywords from the job description and see which ones are missing from your CV.",
  },
  {
    icon: "✨",
    title: "AI CV Optimization",
    description:
      "Improve weak sections, strengthen your wording, and tailor your CV to the role without changing your real experience.",
  },
  {
    icon: "📈",
    title: "Skills Gap Analysis",
    description:
      "See the skills you already match and discover areas where your CV could better align with the role.",
  },
  {
    icon: "📄",
    title: "ATS-Friendly CV",
    description:
      "Generate a polished, readable CV designed to work well with applicant tracking systems.",
  },
];

const Features = () => {
  return (
    <section id="features" className="bg-[#f7faff] px-4 py-24">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#0288d1]">
            Features
          </p>

          <h2 className="text-4xl font-extrabold leading-tight text-[#07152f] sm:text-5xl">
            Everything you need to{" "}
            <span className="text-[#0288d1]">stand out</span>
          </h2>

          <p className="mt-5 text-lg leading-7 text-[#5b6f86]">
            Understand your CV, find what's missing, and optimize it for the
            jobs you actually want.
          </p>
        </div>

        {/* Main Feature */}
        <div className="relative mt-16 overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-[0_20px_60px_rgba(2,136,209,0.10)]">
          <div className="grid lg:grid-cols-2">

            {/* Left */}
            <div className="p-8 sm:p-12 lg:p-14">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
                🎯
              </div>

              <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-[#0288d1]">
                Core Analysis
              </p>

              <h3 className="mt-2 text-3xl font-extrabold text-[#07152f]">
                ATS Match Analysis
              </h3>

              <p className="mt-4 max-w-lg text-base leading-7 text-[#5b6f86]">
                See exactly how well your CV matches a target role. Get a
                clear score, keyword comparison, skills gaps, and practical
                recommendations.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-[#0288d1]">
                  Match Score
                </span>

                <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-[#0288d1]">
                  Keywords
                </span>

                <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-[#0288d1]">
                  Skills Gap
                </span>
              </div>
            </div>

            {/* Right - Score Preview */}
            <div className="flex items-center justify-center bg-gradient-to-br from-[#eaf7ff] to-[#f7fbff] p-8 sm:p-12">
              <div className="w-full max-w-sm rounded-2xl border border-blue-100 bg-white p-6 shadow-xl">

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">
                      ATS Match
                    </p>
                    <p className="mt-1 text-4xl font-extrabold text-[#07152f]">
                      87%
                    </p>
                  </div>

                  <div className="flex h-20 w-20 items-center justify-center rounded-full border-8 border-[#03a9f4] text-lg font-bold text-[#0288d1]">
                    87
                  </div>
                </div>

                <div className="mt-7 space-y-4">

                  <div>
                    <div className="mb-1 flex justify-between text-xs font-medium">
                      <span className="text-gray-600">
                        Keyword Match
                      </span>
                      <span className="text-[#0288d1]">
                        82%
                      </span>
                    </div>

                    <div className="h-2 rounded-full bg-gray-100">
                      <div className="h-2 w-[82%] rounded-full bg-[#03a9f4]" />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1 flex justify-between text-xs font-medium">
                      <span className="text-gray-600">
                        Skills Match
                      </span>
                      <span className="text-[#0288d1]">
                        91%
                      </span>
                    </div>

                    <div className="h-2 rounded-full bg-gray-100">
                      <div className="h-2 w-[91%] rounded-full bg-[#03a9f4]" />
                    </div>
                  </div>

                </div>

                <div className="mt-6 rounded-xl bg-gray-50 p-4">
                  <p className="text-xs font-semibold text-gray-500">
                    Missing keywords
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded-md bg-red-50 px-2 py-1 text-xs text-red-600">
                      Docker
                    </span>

                    <span className="rounded-md bg-red-50 px-2 py-1 text-xs text-red-600">
                      AWS
                    </span>

                    <span className="rounded-md bg-red-50 px-2 py-1 text-xs text-red-600">
                      CI/CD
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Supporting Features */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-blue-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl transition group-hover:scale-105">
                {feature.icon}
              </div>

              <h3 className="mt-5 text-xl font-bold text-[#07152f]">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#5b6f86]">
                {feature.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Features;