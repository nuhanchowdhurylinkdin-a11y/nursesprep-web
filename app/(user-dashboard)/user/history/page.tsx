"use client";

import { useEffect, useState } from "react";
import {
  Search, BarChart2, FileDown, Loader2,
} from "lucide-react";
import { DEMO_EXAM_LIST } from "@/lib/examData";

import { Pagination } from "@/components/ui/Pagination";

import { ExamCard } from "@/components/user/exam/ExamCard";
import { useGetExamSummaryQuery, useGetExamsHistoryQuery } from "@/redux/features/api/auth/authApi";
import { ExamHistoryItem } from "@/types/user/examTypes";
import { useDebounce } from "@/hooks/useDebounce";


export default function ExamHistoryPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const limit = 10;
  const mode = "exam";
  const debouncedSearch = useDebounce(search, 400);

  const { data: historyResponse, isLoading, error } = useGetExamsHistoryQuery({
    mode,
    page,
    limit,
    search: debouncedSearch.trim() ? debouncedSearch.trim() : undefined,
  });
  const { data: examSummaryResponse, isLoading: isSummaryLoading } = useGetExamSummaryQuery();

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const formatDuration = (seconds: number | null | undefined) => {
    if (typeof seconds !== "number" || !Number.isFinite(seconds)) {
      return "-";
    }
    const safe = Math.max(0, Math.floor(seconds));
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${mins}m ${String(secs).padStart(2, "0")}s`;
  };

  const rows = historyResponse?.data ?? [];

  const apiHistoryData: ExamHistoryItem[] = error
    ? DEMO_EXAM_LIST
    : rows
        .map((item: any) => {
          const id = item?.id || item?._id || item?.session_id;
          if (!id) {
            return null;
          }

          return {
            id: String(id),
            title: item.exam_title || item.title || "Nurse Prep Pro Exam",
        type: "Mock",
        date: item.submitted_at
          ? new Date(item.submitted_at).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })
          : "-",
        duration: item.time_spent_label || formatDuration(item.time_taken_seconds),
        questions: item.total_questions ?? 0,
        score: typeof item.score_percentage === "number" ? Math.round(item.score_percentage) : 0,
        status: item.passed ? "Passed" : "Retake",
        icon: "📋",
        iconBg: "bg-blue-50",
          } as ExamHistoryItem;
        })
        .filter(Boolean) as ExamHistoryItem[];

  const filtered = apiHistoryData;

  const averageScore = examSummaryResponse?.data?.average_score;
  const totalExamsFromSummary = examSummaryResponse?.data?.total_exams;

  const averageScoreLabel = isSummaryLoading
    ? "…"
    : typeof averageScore === "number"
      ? `${averageScore.toFixed(1)}%`
      : "-";

  const metaTotal = historyResponse?.meta?.total;
  const metaLastPage = historyResponse?.meta?.last_page;
  const showingCountLabel = typeof metaTotal === "number" ? metaTotal : apiHistoryData.length;
  const totalPages = typeof metaLastPage === "number" && metaLastPage > 0 ? metaLastPage : 1;

  const totalExamsLabel = isSummaryLoading
    ? "…"
    : typeof totalExamsFromSummary === "number"
      ? String(totalExamsFromSummary)
      : typeof metaTotal === "number"
        ? String(metaTotal)
        : String(apiHistoryData.length);

  return (
    <div className=" mx-auto flex flex-col gap-6">
      {/* ── Page Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Exam History</h1>
          <p className="text-sm text-slate-400 mt-0.5">Review your past performance and track your growth.</p>
        </div>

        {/* Stat cards */}
        <div className="flex gap-3 shrink-0">
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-3 flex items-center gap-3 min-w-[130px]">
            <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
              <BarChart2 size={15} className="text-primary" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-medium">Avg. Score</p>
              <div className="flex items-baseline gap-1">
                <span className="text-lg font-bold text-slate-800">{averageScoreLabel}</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-3 flex items-center gap-3 min-w-[110px]">
            <div className="w-8 h-8 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0">
              <FileDown size={15} className="text-indigo-600" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-medium">Total Exams</p>
              <span className="text-lg font-bold text-slate-800">{totalExamsLabel}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Search + Filter ── */}
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search exams by name, category, or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 text-sm text-slate-700 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"
          />
        </div>
      </div>

      {/* ── Exam List ── */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <h2 className="text-sm font-bold text-slate-800">Recent Exams</h2>
            <button className="text-sm font-semibold text-primary border-b border-blue-600 leading-none pb-0.5">History</button>
          </div>
          <p className="text-[11px] text-slate-400">Showing last {showingCountLabel} results</p>
        </div>

        <div className="flex flex-col gap-3 min-h-[300px]">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-4">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p className="text-sm">Retrieving exam history from API...</p>
            </div>
          ) : filtered.length > 0 ? (
            filtered.map((exam) => <ExamCard key={exam.id} exam={exam} />)
          ) : (
            <div className="bg-white border border-slate-100 rounded-2xl px-5 py-10 text-center text-sm text-slate-400">
              {error ? "API connection failed. Showing demo data." : `No exams found for "${search}"`}
            </div>
          )}
        </div>
      </section>

      {/* ── Pagination ── */}
      <Pagination current={page} total={totalPages} onChange={(next) => setPage(next)} />
    </div>
  );
}
