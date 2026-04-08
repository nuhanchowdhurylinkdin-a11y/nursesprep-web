import { DifficultyLevel } from "@/lib/Questionlibrarydata";

export function DiffBadge({ level }: { level: DifficultyLevel }) {
  const map = {
    Beginner: "text-emerald-600",
    Intermediate: "text-amber-500",
    Advanced: "text-red-500",
  };
  const dot = {
    Beginner: "bg-emerald-500",
    Intermediate: "bg-amber-400",
    Advanced: "bg-red-500",
  };
  return (
    <span className={`flex items-center gap-1.5 text-xs font-medium ${map[level]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot[level]}`} />
      {level}
    </span>
  );
}