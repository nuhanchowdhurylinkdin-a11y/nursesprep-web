import { ChevronLeft, ChevronRight } from "lucide-react";

export function Pagination({ current, total, onChange }: {
  current: number;
  total: number;
  onChange: (page: number) => void;
}) {
  const pages = Array.from({ length: total }, (_, i) => i + 1);

  // Simplified page array for demonstration
  let displayPages: (number | string)[] = pages;
  if (total > 7) {
    if (current <= 4) {
      displayPages = [1, 2, 3, 4, 5, "...", total];
    } else if (current >= total - 3) {
      displayPages = [1, "...", total - 4, total - 3, total - 2, total - 1, total];
    } else {
      displayPages = [1, "...", current - 1, current, current + 1, "...", total];
    }
  }

  return (
    <div className="flex items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => current > 1 && onChange(current - 1)}
        disabled={current === 1}
        aria-label="Go to previous page"
        className="w-8 h-8 rounded-xl border cursor-pointer border-slate-200 flex items-center justify-center text-slate-400 hover:border-blue-300 hover:text-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ChevronLeft size={14} />
      </button>
      {displayPages.map((p, i) => (
        <button
          key={i}
          type="button"
          onClick={() => typeof p === "number" && onChange(p)}
          disabled={p === "..."}
          aria-current={p === current ? "page" : undefined}
          aria-label={typeof p === "number" ? `Go to page ${p}` : "More pages"}
          className={`w-8 h-8 rounded-lg cursor-pointer text-sm font-semibold transition-all
            ${p === current
              ? "bg-primary text-white shadow-sm"
              : p === "..."
                ? "text-slate-400 cursor-default"
                : "border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-primary"
            }`}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        onClick={() => current < total && onChange(current + 1)}
        disabled={current === total}
        aria-label="Go to next page"
        className="w-8 h-8 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 hover:border-blue-300 hover:text-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <ChevronRight size={14} />
      </button>
    </div>
  );
}
