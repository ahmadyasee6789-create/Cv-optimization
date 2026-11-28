interface ScoreBadgeProps {
  score: number | null | undefined;
}

export default function ScoreBadge({ score }: ScoreBadgeProps) {
  if (score == null) return <span className="text-slate-400">—</span>;

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
        score >= 75
          ? "bg-green-100 text-green-700"
          : score >= 50
          ? "bg-amber-100 text-amber-700"
          : "bg-slate-100 text-slate-600"
      }`}
    >
      {score}
    </span>
  );
}
