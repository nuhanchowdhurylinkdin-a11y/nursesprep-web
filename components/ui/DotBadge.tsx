import { ExamStatus } from "@/lib/mockExamData";

export function DotBadge({ status }: { status: ExamStatus }) {
  const map = {
    Published: { dot: "bg-emerald-500", text: "text-slate-700" },
    Draft: { dot: "bg-amber-400", text: "text-slate-700" },
    Archived: { dot: "bg-slate-400", text: "text-slate-500" },
  };
  const s = map[status];
  return (
    <span className={`flex items-center gap-1.5 text-xs font-medium ${s.text}`}>
      <span className={`w-2 h-2 rounded-full ${s.dot}`} />
      {status}
    </span>
  );
}