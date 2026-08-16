"use client";

import { FileText } from "lucide-react";

type Props = {
  before: string;
  after: string;
};

export default function SummaryComparison({
  before,
  after,
}: Props) {
  return (
    <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

      <div className="flex items-center gap-2 mb-6">

        <FileText className="text-[#0288d1]" />

        <h2 className="text-xl font-bold text-gray-900">
          Professional Summary
        </h2>

      </div>

      <div className="grid lg:grid-cols-2 gap-6">

        <div>

          <h3 className="font-semibold text-red-500 mb-3">
            Before
          </h3>

          <div className="rounded-xl border bg-gray-50 p-5 text-gray-700 leading-7">
            {before}
          </div>

        </div>

        <div>

          <h3 className="font-semibold text-green-600 mb-3">
            After
          </h3>

          <div className="rounded-xl border border-green-200 bg-green-50 p-5 text-gray-700 leading-7">
            {after}
          </div>

        </div>

      </div>

    </section>
  );
}