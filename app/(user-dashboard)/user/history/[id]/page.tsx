"use client";
import Link from "next/link";
import {
  ArrowLeft, BarChart2,  ChevronRight
} from "lucide-react";

import { QuestionCard } from "@/components/user/exam/QuestionCard";
import { DEMO_ERROR_BREAKDOWN, DEMO_INCORRECT_QUESTIONS } from "@/lib/examData";


// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ExamResultPage({ params }: { params: { id: string } }) {
  const examId = params.id;

  return (
    <div className="flex flex-col gap-6">
      {/* ── Back nav ── */}
      <div className="flex items-center gap-3">
        <Link
          href="/user/history"
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft size={14} />
          Back to Exam History
        </Link>
        <span className="text-slate-200">/</span>
        <span className="text-xs text-slate-400">Exam Result</span>
      </div>

      {/* ── Score summary ── */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-6 py-5">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <p className="text-xs text-slate-400 font-medium mb-1">Full Mock Exam #14</p>
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-blue-600">85%</span>
              <span className="text-sm font-semibold text-emerald-500 bg-emerald-50 px-2.5 py-1 rounded-full">Passed</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">Oct 24, 2023 · 1h 20m · 100 questions</p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Correct", value: "85", color: "text-emerald-600", bg: "bg-emerald-50" },
              { label: "Incorrect", value: "12", color: "text-red-500", bg: "bg-red-50" },
              { label: "Skipped", value: "3", color: "text-slate-500", bg: "bg-slate-50" },
            ].map(({ label, value, color, bg }) => (
              <div key={label} className={`${bg} rounded-xl px-3 py-2 text-center`}>
                <p className={`text-lg font-bold ${color}`}>{value}</p>
                <p className="text-[10px] text-slate-400 font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Error Breakdown ── */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center">
              <BarChart2 size={13} className="text-red-500" />
            </div>
            <span className="text-sm font-bold text-slate-800">Error Breakdown</span>
          </div>

          <div className="flex gap-2 flex-wrap">
            {DEMO_ERROR_BREAKDOWN.map(({ label, count, priority }) => {
              const styles = {
                highest: "bg-red-50 border-red-200 text-red-700",
                second: "bg-blue-50 border-blue-200 text-blue-700",
                other: "bg-slate-50 border-slate-200 text-slate-600",
              };
              return (
                <div key={label} className={`border rounded-xl px-3 py-2 ${styles[priority]}`}>
                  {priority === "highest" && (
                    <p className="text-[9px] font-bold uppercase tracking-wider mb-0.5 text-red-400">Highest Error</p>
                  )}
                  {priority === "second" && (
                    <p className="text-[9px] font-bold uppercase tracking-wider mb-0.5 text-blue-400">Second Priority</p>
                  )}
                  {priority === "other" && (
                    <p className="text-[9px] font-bold uppercase tracking-wider mb-0.5 text-slate-400">Other</p>
                  )}
                  <p className="text-xs font-bold">
                    {label} ({count})
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Incorrect Questions ── */}
      <div className="flex flex-col gap-4">
        {DEMO_INCORRECT_QUESTIONS.map((q) => (
          <QuestionCard key={q.number} q={q} />
        ))}

        {/* More indicator */}
        <div className="bg-white border border-dashed border-slate-200 rounded-2xl px-5 py-6 text-center">
          <p className="text-xs font-semibold text-slate-400">+ 9 more incorrect questions to review</p>
        </div>
      </div>

      {/* ── CTA ── */}
      <div className="flex flex-col items-center gap-2 pb-4">
        <Link
          href={`/user/history/${examId}/analytics`}
          className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-3.5 rounded-2xl transition-colors shadow-md"
        >
          See Analytics
          <ChevronRight size={15} />
        </Link>
        <p className="text-[11px] text-blue-500">This will generate a custom quiz based on your error categories.</p>
      </div>
    </div>
  );
}