import { AlertTriangle, Calculator } from "lucide-react";

export function PriorityBadge({ priority }: { priority: string }) {
  const map: Record<string, string> = {
    "High Priority": "bg-red-50 text-red-500 border-red-100",
    "Calculation Error": "bg-amber-50 text-amber-600 border-amber-100",
    Review: "bg-blue-50 text-blue-600 border-blue-100",
  };
  const Icon = priority === "Calculation Error" ? Calculator : AlertTriangle;
  return (
    <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${map[priority] ?? "bg-slate-50 text-slate-500 border-slate-100"}`}>
      <Icon size={10} />
      {priority}
    </span>
  );
}