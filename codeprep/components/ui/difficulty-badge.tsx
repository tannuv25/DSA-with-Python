import type { Difficulty } from "@/types/question";

const styles: Record<Difficulty, string> = {
  Easy: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  Medium: "bg-amber-50 text-amber-700 ring-amber-100",
  Hard: "bg-rose-50 text-rose-700 ring-rose-100",
  Complex: "bg-violet-50 text-violet-700 ring-violet-100",
  Unrated: "bg-slate-100 text-slate-600 ring-slate-200",
};

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${styles[difficulty]}`}>
      {difficulty}
    </span>
  );
}
