import { TypeBadge } from "@/components/ui/TypeBadge";
import { ExamHistoryItem } from "@/types/user/examTypes";
import { Calendar, ChevronRight, Clock, List } from "lucide-react";
import Link from "next/link";

export function ExamCard({ exam }: { exam: ExamHistoryItem }) {
  const passed = exam.status === "Passed";
  return (
    <Link
      href={`/user/history/${exam.id}`}
      className="group flex items-center gap-4 bg-white border border-slate-100 rounded-2xl px-5 py-4 shadow-sm hover:shadow-md hover:border-blue-100 transition-all"
    >
      {/* Icon */}
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0 ${exam.iconBg}`}>
        {exam.icon}
      </div>

      {/* Meta */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <span className="text-sm font-bold text-slate-800">{exam.title}</span>
          <TypeBadge type={exam.type} />
        </div>
        <div className="flex items-center gap-4 flex-wrap">
          <span className="flex items-center gap-1 text-[11px] text-slate-400">
            <Calendar size={11} /> {exam.date}
          </span>
          <span className="flex items-center gap-1 text-[11px] text-slate-400">
            <Clock size={11} /> {exam.duration}
          </span>
          <span className="flex items-center gap-1 text-[11px] text-slate-400">
            <List size={11} /> {exam.questions} Questions
          </span>
        </div>
      </div>

      {/* Score */}
      <div className="text-right shrink-0">
        <p className={`text-xl font-bold ${passed ? "text-blue-600" : "text-amber-500"}`}>
          {exam.score}%
        </p>
        <p className={`text-[11px] font-semibold ${passed ? "text-emerald-500" : "text-amber-500"}`}>
          {exam.status}
        </p>
      </div>

      <ChevronRight size={16} className="text-slate-300 group-hover:text-blue-500 transition-colors shrink-0" />
    </Link>
  );
}