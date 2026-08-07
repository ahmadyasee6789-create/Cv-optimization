import { Lightbulb } from "lucide-react";

type Props = {
  suggestions: string[];
};

const SuggestionsCard = ({ suggestions }: Props) => {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-5">
        <Lightbulb className="w-6 h-6 text-yellow-500" />

        <h2 className="text-xl font-bold text-gray-900">
          AI Suggestions
        </h2>
      </div>

      <div className="space-y-4">
        {suggestions.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-3 rounded-xl bg-yellow-50 p-4"
          >
            <Lightbulb className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" />

            <p className="text-sm text-gray-700 leading-6">
              {item}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuggestionsCard;