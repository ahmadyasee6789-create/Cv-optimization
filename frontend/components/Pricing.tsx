import React from "react";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Try the ATS analysis before upgrading.",
    features: [
      "1 CV analysis",
      "ATS match score",
      "Basic keyword analysis",
      "Skills gap overview",
    ],
    button: "Analyze My CV",
    popular: false,
  },
  {
    name: "Pro",
    price: "$9",
    period: "/month",
    description: "Everything you need to optimize your CV.",
    features: [
      "Unlimited ATS analysis",
      "AI CV optimization",
      "Job-specific keyword matching",
      "Skills gap analysis",
      "Optimized CV downloads",
    ],
    button: "Get Pro",
    popular: true,
  },
  {
    name: "Premium",
    price: "$19",
    period: "/month",
    description: "For active job seekers applying at scale.",
    features: [
      "Everything in Pro",
      "Multiple CV versions",
      "Advanced job matching",
      "Cover letter generation",
      "Priority processing",
    ],
    button: "Go Premium",
    popular: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="bg-white px-4 py-24">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#0288d1]">
            Pricing
          </p>

          <h2 className="text-4xl font-extrabold leading-tight text-[#07152f] sm:text-5xl">
            Choose the plan that fits your job search
          </h2>

          <p className="mt-5 text-lg leading-7 text-[#5b6f86]">
            Start free, see your ATS results, and upgrade when you are ready
            to optimize more applications.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl border p-8 transition duration-300 ${
                plan.popular
                  ? "border-[#0288d1] bg-white shadow-[0_20px_60px_rgba(2,136,209,0.16)] scale-[1.02]"
                  : "border-gray-200 bg-white shadow-sm hover:-translate-y-1 hover:shadow-lg"
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[#0288d1] px-5 py-2 text-xs font-bold text-white shadow-md">
                  MOST POPULAR
                </div>
              )}

              {/* Plan */}
              <h3 className="text-xl font-bold text-[#07152f]">
                {plan.name}
              </h3>

              <p className="mt-2 min-h-[48px] text-sm leading-6 text-[#5b6f86]">
                {plan.description}
              </p>

              {/* Price */}
              <div className="mt-7 flex items-end">
                <span className="text-5xl font-extrabold text-[#07152f]">
                  {plan.price}
                </span>

                {plan.period && (
                  <span className="mb-2 ml-1 text-sm text-gray-500">
                    {plan.period}
                  </span>
                )}
              </div>

              {/* Button */}
              <button
                className={`mt-8 w-full rounded-xl py-3.5 text-sm font-bold transition ${
                  plan.popular
                    ? "bg-[#0288d1] text-white hover:bg-[#0277bd]"
                    : "border border-[#0288d1] bg-white text-[#0288d1] hover:bg-blue-50"
                }`}
              >
                {plan.button}
              </button>

              {/* Divider */}
              <div className="my-8 border-t border-gray-100" />

              {/* Features */}
              <p className="text-sm font-bold text-[#07152f]">
                What's included
              </p>

              <div className="mt-5 space-y-4">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-3"
                  >
                    <span className="mt-0.5 text-sm font-bold text-[#0288d1]">
                      ✓
                    </span>

                    <span className="text-sm leading-5 text-[#5b6f86]">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="mt-10 text-center text-sm text-gray-500">
          No credit card required to try your first CV analysis.
        </p>
      </div>
    </section>
  );
};

export default Pricing;