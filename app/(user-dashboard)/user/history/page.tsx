"use client";

import { useState } from "react";
import {
  Search, SlidersHorizontal, BarChart2, FileDown, Loader2,
} from "lucide-react";
import { DEMO_EXAM_LIST } from "@/lib/examData";

import { Pagination } from "@/components/ui/Pagination";

import { ExamCard } from "@/components/user/exam/ExamCard";
import { useGetExamsHistoryQuery } from "@/redux/features/api/auth/authApi";
import { ExamHistoryItem } from "@/types/user/examTypes";


export default function ExamHistoryPage() {
  const [search, setSearch] = useState("");
  const { data: historyResponse, isLoading, error } = useGetExamsHistoryQuery();

  // Map API data if available, otherwise use demo data
  const apiHistoryData: ExamHistoryItem[] = historyResponse?.data?.map((item: any) => ({
    id: item.id || item._id,
    title: item.title || "Nurse Prep Pro Exam",
    type: item.type || "Mock",
    date: item.created_at ? new Date(item.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "Oct 24, 2023",
    duration: item.duration || "1h 20m",
    questions: item.total_questions || 100,
    score: item.score || 0,
    status: (item.score || 0) >= 70 ? "Passed" : "Retake",
    icon: "📋",
    iconBg: "bg-blue-50",
  })) || DEMO_EXAM_LIST;

  const filtered = apiHistoryData.filter((e) =>
    e.title.toLowerCase().includes(search.toLowerCase()) ||
    e.type.toLowerCase().includes(search.toLowerCase())
  );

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
              <BarChart2 size={15} className="text-blue-600" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-medium">Avg. Score</p>
              <div className="flex items-baseline gap-1">
                <span className="text-lg font-bold text-slate-800">78.4%</span>
                <span className="text-[10px] font-semibold text-emerald-500">↑2%</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-3 flex items-center gap-3 min-w-[110px]">
            <div className="w-8 h-8 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0">
              <FileDown size={15} className="text-indigo-600" />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-medium">Total Exams</p>
              <span className="text-lg font-bold text-slate-800">{apiHistoryData.length}</span>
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
        <button className="flex items-center gap-2 px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-all shadow-sm">
          <SlidersHorizontal size={15} />
          Filters
        </button>
      </div>

      {/* ── Exam List ── */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <h2 className="text-sm font-bold text-slate-800">Recent Exams</h2>
            <button className="text-sm font-semibold text-blue-600 border-b border-blue-600 leading-none pb-0.5">History</button>
          </div>
          <p className="text-[11px] text-slate-400">Showing last {apiHistoryData.length} results</p>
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
      <Pagination current={1} total={8} />
    </div>
  );
}