import { ChevronLeft, ChevronRight } from "lucide-react";

export function Pagination({ current, total }: { current: number; total: number }) {
  const pages = [1, 2, 3, "...", 8];
  return (
    <div className="flex items-center justify-center gap-2">
      <button className="w-8 h-8 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 hover:border-blue-300 hover:text-blue-600 transition-all">
        <ChevronLeft size={14} />
      </button>
      {pages.map((p, i) => (
        <button
          key={i}
          className={`w-8 h-8 rounded-xl text-sm font-semibold transition-all
            ${p === current
              ? "bg-blue-600 text-white shadow-sm"
              : p === "..."
                ? "text-slate-400 cursor-default"
                : "border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-blue-600"
            }`}
        >
          {p}
        </button>
      ))}
      <button className="w-8 h-8 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 hover:border-blue-300 hover:text-blue-600 transition-all">
        <ChevronRight size={14} />
      </button>
    </div>
  );
}