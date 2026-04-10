import { div } from "framer-motion/client";

export function StatusBadge({ status }: { status: string }) {
  const normalized = status?.toLowerCase();

  const map: Record<string, string> = {
    active: "bg-emerald-50 text-emerald-600 border-emerald-100",
    trialing: "bg-amber-50 text-amber-600 border-amber-100",
    inactive: "bg-slate-100 text-slate-500 border-slate-200",
    expired: "bg-rose-50 text-rose-600 border-rose-100",
    blocked: "bg-red-50 text-red-600 border-red-200",
    pending: "bg-blue-50 text-primary border-blue-100",
    completed: "bg-emerald-50 text-emerald-600 border-emerald-100",
    "in progress": "bg-amber-50 text-amber-600 border-amber-100",
    published: "bg-emerald-50 text-emerald-600 border-emerald-100",
    draft: "bg-amber-50 text-amber-600 border-amber-100",
    archived: "bg-slate-50 text-slate-600 border-slate-100",
  };

  const labelMap: Record<string, string> = {
    active: "Active",
    trialing: "Trialing",
    inactive: "Inactive",
    expired: "Expired",
    blocked: "Blocked",
    pending: "Pending",
  };

  return (
   <div className="w-fit" > 
    <span
      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
        map[normalized] ?? "bg-slate-100 text-slate-500 border-slate-200"
      }`}
    >
      {labelMap[normalized] ?? status}
    </span>
    </div>

  );
}