import { PriorityBadge } from "@/components/ui/PriorityBadge";
import { IncorrectQuestion } from "@/types/user/examTypes";
import { CheckCircle2, Eye, XCircle } from "lucide-react";
import { useState } from "react";

export function QuestionCard({ q }: { q: IncorrectQuestion }) {
  const [showRationale, setShowRationale] = useState(false);

  return (
    <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 px-5 pt-4 pb-3 border-b border-slate-50">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            #{q.number} — {q.category}
          </span>
          <PriorityBadge priority={q.priority} />
        </div>
        <button
          onClick={() => setShowRationale(!showRationale)}
          className="flex items-center gap-1.5 text-[11px] font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-xl transition-all shrink-0"
        >
          <Eye size={12} />
          Review Rationale
        </button>
      </div>

      {/* Question text */}
      <div className="px-5 py-4">
        <p className="text-sm text-slate-700 leading-relaxed mb-4">{q.questionText}</p>

        {/* Choice comparison */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Wrong */}
          <div className="flex items-start gap-2.5 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
            <XCircle size={15} className="text-red-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-[10px] font-semibold text-red-400 mb-0.5">Your Choice</p>
              <p className="text-xs text-red-700">{q.yourChoice}</p>
            </div>
          </div>

          {/* Correct */}
          <div className="flex items-start gap-2.5 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3">
            <CheckCircle2 size={15} className="text-emerald-500 mt-0.5 shrink-0" />
            <div>
              <p className="text-[10px] font-semibold text-emerald-600 mb-0.5">Correct Choice</p>
              <p className="text-xs text-emerald-700">{q.correctChoice}</p>
            </div>
          </div>
        </div>

        {/* Rationale (expandable) */}
        {showRationale && (
          <div className="mt-3 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
            <p className="text-[10px] font-semibold text-blue-600 mb-1">Rationale</p>
            <p className="text-xs text-blue-700 leading-relaxed">
              The correct choice directly addresses the immediate clinical need. Option A involves provider notification which, while sometimes appropriate, is not the immediate first action. Option B delays intervention without addressing the client&apos;s need.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}