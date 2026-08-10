import Link from "next/link"
export default function CTA() {
  return (
    <section className="mx-4 mb-0 rounded-t-3xl bg-gradient-to-b from-[#03a9f4] to-[#0288d1] px-6 py-20 text-center text-white md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">
          Ready to Level Up Your Career?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90 md:text-2xl">
          Join millions of professionals who&apos;ve transformed their
          resumes with AI
        </p>

        <Link
          href="/create_resume"
          type="button"
          className="mt-10 rounded-2xl bg-white px-12 py-6 text-xl font-semibold text-blue-600 shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
        >
          Create Your Resume From Scratch
        </Link>
      </div>
    </section>
  );
}