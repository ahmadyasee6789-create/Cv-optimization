"use client";

import Link from "next/link";

const templates = [
  {
    id: "modern",
    name: "Modern",
    description: "Clean and ATS-friendly for modern applications.",
    image: "/Modern.jpg",
  },
  {
    id: "traditional",
    name: "Traditional",
    description: "Classic professional layout for a timeless look.",
    image: "/Traditional.jpg",
  },
  {
    id: "professional",
    name: "Professional",
    description: "A polished design with a strong visual hierarchy.",
    image: "/Professional.jpg",
  },
];

export default function TemplatesPage() {
  return (
    <main className="min-h-screen bg-[#f8fafc]">
      {/* Hero */}
      <section className="border-b border-gray-100 bg-white px-4 py-20">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0288d1]">
            Resume Templates
          </p>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#07152f] sm:text-5xl">
            Choose a template that fits you
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#5b6f86] sm:text-lg">
            Start from scratch or upload your existing CV and build a
            polished, job-ready resume with a design that matches your style.
          </p>
        </div>
      </section>

      {/* Templates */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {templates.map((template) => (
              <div
                key={template.id}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Preview */}
                <div className="relative aspect-[794/1123] overflow-hidden bg-gray-100">
                  <img
                    src={template.image}
                    alt={`${template.name} resume template`}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                  />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 transition duration-300 group-hover:opacity-100">
                    <div className="flex flex-col gap-3">

                      <Link
                        href={`/create_resume?template=${template.id}`}
                        className="rounded-lg bg-white px-6 py-3 text-center text-sm font-bold text-gray-900 shadow-lg transition hover:bg-gray-100"
                      >
                        Create Resume
                      </Link>

                      <Link
                        href={`/analyze?template=${template.id}`}
                        className="rounded-lg border border-white bg-white/10 px-6 py-3 text-center text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-gray-900"
                      >
                        Upload CV
                      </Link>

                    </div>
                  </div>

                  {/* Selected/new badge */}
                  <div className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-gray-700 shadow-sm">
                    {template.name}
                  </div>
                </div>

                {/* Card content */}
                <div className="p-5">
                  <h2 className="text-xl font-bold text-[#07152f]">
                    {template.name}
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-[#5b6f86]">
                    {template.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-xs font-medium text-gray-400">
                      A4 · ATS Ready
                    </span>

                    <Link
                      href={`/create_resume?template=${template.id}`}
                      className="text-sm font-semibold text-[#0288d1] hover:text-[#0277bd]"
                    >
                      Use template →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 pb-20">
        <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-r from-[#03a9f4] to-[#0288d1] px-6 py-12 text-center text-white shadow-xl sm:px-10">
          <h2 className="text-3xl font-extrabold">
            Ready to build your resume?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
            Choose a template and create a professional CV, or upload your
            existing CV to analyze and optimize it.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/create_resume"
              className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#0288d1] transition hover:bg-blue-50"
            >
              Create Resume
            </Link>

            <Link
              href="/analyze"
              className="rounded-xl border border-white/70 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#0288d1]"
            >
              Upload CV
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}