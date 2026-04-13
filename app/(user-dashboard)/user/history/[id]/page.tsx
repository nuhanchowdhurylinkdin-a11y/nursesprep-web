"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft, CheckCircle2, ChevronRight, Loader2, XCircle
} from "lucide-react";

import { useMemo, useState } from "react";
import { useGetComprehensiveReportQuery } from "@/redux/features/api/auth/authApi";
import { skipToken } from "@reduxjs/toolkit/query";


// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ExamResultPage() {
  const params = useParams();
  const rawId = params?.id;
  const examId = typeof rawId === "string" ? rawId : Array.isArray(rawId) ? rawId[0] : "";

  const { data: reportResponse, isLoading, isError } = useGetComprehensiveReportQuery(
    examId ? examId : skipToken
  );
  const report = reportResponse?.data;

  const [analysisFilter, setAnalysisFilter] = useState<"all" | "incorrect" | "correct">("all");
  const [expandedQuestionId, setExpandedQuestionId] = useState<string | null>(null);

  const isPass = (report?.nclex_status || "").toUpperCase() === "PASS";

  const filteredAnalysis = useMemo(() => {
    const rows = report?.detailed_analysis ?? [];
    if (analysisFilter === "all") return rows;
    if (analysisFilter === "correct") return rows.filter((r) => r.is_correct === true);
    if (analysisFilter === "incorrect") return rows.filter((r) => r.is_correct === false);
    return rows;
  }, [analysisFilter, report?.detailed_analysis]);

  const correctCount = report?.tabs?.correct ?? 0;
  const incorrectCount = report?.tabs?.incorrect ?? 0;
  const allCount = report?.tabs?.all ?? report?.questions_count ?? 0;
  const skippedCount = Math.max(0, allCount - correctCount - incorrectCount);

  return (
    <div className="flex flex-col gap-6">
      {/* ── Back nav ── */}
      <div className="flex items-center gap-3">
        <Link
          href="/user/history"
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-primary transition-colors"
        >
          <ArrowLeft size={14} />
          Back to Exam History
        </Link>
        <span className="text-slate-200">/</span>
        <span className="text-xs text-slate-400">Exam Result</span>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-100 bg-white px-6 py-16 text-slate-400 shadow-sm">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm">Loading report…</p>
        </div>
      ) : !examId ? (
        <div className="rounded-2xl border border-slate-100 bg-white px-6 py-10 text-center text-sm text-slate-400 shadow-sm">
          Missing report id.
        </div>
      ) : isError || !report ? (
        <div className="rounded-2xl border border-slate-100 bg-white px-6 py-10 text-center text-sm text-slate-400 shadow-sm">
          Failed to load report.
        </div>
      ) : (
        <>
          {/* ── Score summary ── */}
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-6 py-5">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <p className="text-xs text-slate-400 font-medium mb-1">Comprehensive Report</p>
                <div className="flex items-baseline gap-3 flex-wrap">
                  <span className="text-4xl font-bold text-primary">{Math.round(report.score_percentage)}%</span>
                  <span
                    className={`text-sm font-semibold px-2.5 py-1 rounded-full ${
                      isPass ? "text-emerald-500 bg-emerald-50" : "text-red-500 bg-red-50"
                    }`}
                  >
                    {isPass ? "Passed" : "Retake"}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  {report.time_spent_label} · {report.questions_count} questions
                </p>
                <p className="text-xs text-slate-500 mt-3 bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 max-w-2xl">
                  {report.nclex_message}
                </p>
                <p className="text-xs text-slate-400 mt-3">Focus Category: <span className="font-semibold text-slate-600">{report.focus_category}</span></p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Correct", value: String(correctCount), color: "text-emerald-600", bg: "bg-emerald-50" },
                  { label: "Incorrect", value: String(incorrectCount), color: "text-red-500", bg: "bg-red-50" },
                  { label: "Skipped", value: String(skippedCount), color: "text-slate-500", bg: "bg-slate-50" },
                ].map(({ label, value, color, bg }) => (
                  <div key={label} className={`${bg} rounded-xl px-3 py-2 text-center`}>
                    <p className={`text-lg font-bold ${color}`}>{value}</p>
                    <p className="text-[10px] text-slate-400 font-medium">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Detailed Analysis ── */}
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <span className="text-sm font-bold text-slate-800">Detailed Analysis</span>
              <div className="grid grid-cols-3 rounded-2xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => {
                    setAnalysisFilter("all");
                    setExpandedQuestionId(null);
                  }}
                  className={`h-9 rounded-xl px-4 text-xs font-semibold transition-colors ${
                    analysisFilter === "all" ? "bg-primary text-white" : "text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  All ({report.tabs.all})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAnalysisFilter("incorrect");
                    setExpandedQuestionId(null);
                  }}
                  className={`h-9 rounded-xl px-4 text-xs font-semibold transition-colors ${
                    analysisFilter === "incorrect" ? "bg-primary text-white" : "text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  Incorrect ({report.tabs.incorrect})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAnalysisFilter("correct");
                    setExpandedQuestionId(null);
                  }}
                  className={`h-9 rounded-xl px-4 text-xs font-semibold transition-colors ${
                    analysisFilter === "correct" ? "bg-primary text-white" : "text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  Correct ({report.tabs.correct})
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3">
              {filteredAnalysis.length === 0 ? (
                <div className="bg-white border border-slate-100 rounded-2xl px-5 py-10 text-center text-sm text-slate-400">
                  No questions found.
                </div>
              ) : (
                filteredAnalysis.map((item) => {
                  const isExpanded = expandedQuestionId === item.session_question_id;
                  const status = item.is_correct ? "correct" : "incorrect";

                  return (
                    <div key={item.session_question_id} className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
                      <div className="flex items-start justify-between gap-3 px-5 pt-4 pb-3 border-b border-slate-50">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                            #{item.index} — {item.category_label}
                          </span>
                          <span className="text-[10px] font-semibold text-slate-500 bg-slate-50 px-2.5 py-1 rounded-full">
                            {item.topic_label}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setExpandedQuestionId(isExpanded ? null : item.session_question_id)}
                          className="flex items-center gap-1.5 text-[11px] font-semibold text-primary hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-xl transition-all shrink-0"
                        >
                          {status === "correct" ? (
                            <CheckCircle2 size={12} className="text-emerald-500" />
                          ) : (
                            <XCircle size={12} className="text-red-400" />
                          )}
                          View Rationales
                        </button>
                      </div>

                      <div className="px-5 py-4">
                        <p className="text-sm text-slate-700 leading-relaxed">{item.question_text}</p>

                        {isExpanded ? (
                          <div className="mt-4 bg-slate-50 border border-slate-100 rounded-xl px-4 py-3">
                            <p className="text-[10px] font-semibold text-slate-500 mb-2">Rationales</p>
                            <div className="space-y-2 text-xs text-slate-700">
                              <p><span className="font-bold text-slate-600">A:</span> {item.rationales.option_a}</p>
                              <p><span className="font-bold text-slate-600">B:</span> {item.rationales.option_b}</p>
                              <p><span className="font-bold text-slate-600">C:</span> {item.rationales.option_c}</p>
                              <p><span className="font-bold text-slate-600">D:</span> {item.rationales.option_d}</p>
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* ── CTA ── */}
          <div className="flex flex-col items-center gap-2 pb-4">
            <Link
              href={`/user/history/${examId}/analytics`}
              className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-blue-700 text-white text-sm font-semibold py-3.5 rounded-2xl transition-colors shadow-md"
            >
              See Analytics
              <ChevronRight size={15} />
            </Link>
            <p className="text-[11px] text-blue-500">This will generate a custom quiz based on your error categories.</p>
          </div>
        </>
      )}
    </div>
  );
}