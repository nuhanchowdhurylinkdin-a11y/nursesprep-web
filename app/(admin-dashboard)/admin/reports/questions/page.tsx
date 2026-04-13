"use client";

import Link from "next/link";
import { SlidersHorizontal, Download, TrendingDown, TrendingUp, ChevronRight, Loader2 } from "lucide-react";
import { 
  useGetQuestionStatsQuery, 
  useGetEngagementGraphQuery, 
  useGetEasiestQuestionsQuery,
  useGetHardestQuestionsQuery
} from "@/redux/features/api/admin/adminQuestionsReportApi";
import { useState } from "react";
import { EngagementGraphPoint } from "@/types/admin/AdminQuestionsReportTypes";

// ─── Scatter Plot ─────────────────────────────────────────────────────────────
function ScatterPlot({ points }: { points: EngagementGraphPoint[] }) {
  const W = 500;
  const H = 220;
  const PAD = { left: 40, right: 20, top: 20, bottom: 40 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const yLines = [0, 25, 50, 75, 100];
  const xLines = [0, 25, 50, 75, 100];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" preserveAspectRatio="xMidYMid meet">
      {/* Y gridlines + labels */}
      {yLines.map((pct) => {
        const y = PAD.top + innerH - (pct / 100) * innerH;
        return (
          <g key={pct}>
            <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} stroke="#f1f5f9" strokeWidth="1" />
            <text x={PAD.left - 8} y={y + 3} textAnchor="end" fontSize="10" fill="#cbd5e1">{pct}</text>
          </g>
        );
      })}

      {/* X gridlines + labels */}
      {xLines.map((pct) => {
        const x = PAD.left + (pct / 100) * innerW;
        return (
          <g key={pct}>
            <line x1={x} y1={PAD.top} x2={x} y2={PAD.top + innerH} stroke="#f1f5f9" strokeWidth="1" />
            <text x={x} y={H - 15} textAnchor="middle" fontSize="10" fill="#cbd5e1">{pct}%</text>
          </g>
        );
      })}

      {/* Axis Titles */}
      <text x={PAD.left + innerW / 2} y={H - 2} textAnchor="middle" fontSize="10" fontWeight="600" fill="#94a3b8">Difficulty (Accuracy %)</text>
      <text
        x={12}
        y={PAD.top + innerH / 2}
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="#94a3b8"
        transform={`rotate(-90, 12, ${PAD.top + innerH / 2})`}
      >
        Engagement (Students)
      </text>

      {/* Data points */}
      {points.map((pt, i) => {
        // Calculate base coordinates
        let baseCx = PAD.left + (pt.accuracy_percent / 100) * innerW;
        const maxEngagement = Math.max(...points.map(p => p.engagement_students), 1);
        let baseCy = PAD.top + innerH - (pt.engagement_students / maxEngagement) * innerH;
        
        // Apply tiny jitter based on index to prevent perfect overlap
        const jitterX = (i % 3 - 1) * 3; 
        const jitterY = (Math.floor(i / 3) % 3 - 1) * 3;
        
        const cx = baseCx + jitterX;
        const cy = baseCy + jitterY;
        
        const isHighVolume = pt.volume_category === "High Volume";
        const r = isHighVolume ? 7 : 4;
        const fill = isHighVolume ? "rgba(37,99,235,0.7)" : "rgba(148,163,184,0.5)";
        
        return (
          <g key={i} className="group">
            <circle 
              cx={cx} 
              cy={cy} 
              r={r} 
              fill={fill}
              className="transition-all duration-300 hover:fill-primary active:scale-125"
              style={{ cursor: "pointer" }}
            />
            <title>{`${pt.topic}: ${pt.accuracy_percent}% accuracy, ${pt.engagement_students} students`}</title>
          </g>
        );
      })}
    </svg>
  );
}

// ─── Mini accuracy bar ────────────────────────────────────────────────────────
function AccuracyBar({ pct, color }: { pct: number; color: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[11px] font-bold" style={{ color }}>{pct}%</span>
      <div className="w-14 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function QuestionPerformancePage() {
  const [easyPage, setEasyPage] = useState(1);
  const [hardPage, setHardPage] = useState(1);
  const limit = 5;

  // API Queries
  const { data: statsRes, isLoading: isStatsLoading } = useGetQuestionStatsQuery();
  const { data: graphRes, isLoading: isGraphLoading } = useGetEngagementGraphQuery();
  const { data: easiestRes, isLoading: isEasiestLoading } = useGetEasiestQuestionsQuery({ page: easyPage, limit });
  const { data: hardestRes, isLoading: isHardestLoading } = useGetHardestQuestionsQuery({ page: hardPage, limit });

  const stats = statsRes?.data;
  const graphPoints = graphRes?.data?.graph_data ?? [];
  const easiestQuestions = easiestRes?.data?.easiest_questions ?? [];
  const hardestQuestions = hardestRes?.data?.hardest_questions ?? [];
  
  const easyMeta = easiestRes?.meta;
  const hardMeta = hardestRes?.meta;

  const SUMMARY_STATS = [
    { 
      label: "Avg. Accuracy", 
      value: `${stats?.avg_accuracy ?? 0}%`, 
      change: `${stats?.accuracy_trend_percent ? (stats.accuracy_trend_percent > 0 ? "+" : "") : ""}${stats?.accuracy_trend_percent ?? 0}%`, 
      positive: (stats?.accuracy_trend_percent ?? 0) >= 0, 
      sub: stats?.trend_label ?? "v.s. last period" 
    },
    { 
      label: "Questions Analyzed", 
      value: stats?.questions_analyzed?.toLocaleString() ?? "0", 
      change: `+${stats?.questions_analyzed_trend_percent ?? 0}%`, 
      positive: true, 
      sub: stats?.questions_analyzed_note ?? "Across categories" 
    },
    { 
      label: "Total Responses", 
      value: stats?.total_responses?.toLocaleString() ?? "0", 
      change: `+${stats?.total_responses_trend_percent ?? 0}%`, 
      positive: true, 
      sub: stats?.total_responses_note ?? "Growing engagement" 
    },
    { 
      label: "Flagged Items", 
      value: stats?.flagged_items?.toLocaleString() ?? "0", 
      change: `${stats?.flagged_items_trend_percent ?? 0}%`, 
      positive: (stats?.flagged_items_trend_percent ?? 0) <= 0, 
      sub: stats?.flagged_note ?? "Requires review" 
    },
  ];

  if (isStatsLoading || isGraphLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-3">
        <Loader2 className="animate-spin text-primary" size={40} />
        <p className="text-sm font-bold text-slate-500">Loading metrics...</p>
      </div>
    );
  }

  return (
    <div className=" mx-auto flex flex-col gap-6">

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-400 flex-wrap">
        <Link href="/admin" className="hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={11} />
        <Link href="/admin/reports" className="hover:text-primary transition-colors">Reports</Link>
        <ChevronRight size={11} />
        <span className="text-slate-600 font-medium">Question Metrics</span>
      </nav>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Question Performance</h1>
          <p className="text-sm text-slate-400 mt-0.5">Detailed breakdown of difficulty curves and student engagement across the medical question bank.</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-200 px-3.5 py-2 rounded-xl hover:border-blue-300 transition-all">
            <SlidersHorizontal size={13} /> Filter Data
          </button>
          <button className="flex items-center gap-1.5 text-xs font-semibold text-white bg-primary hover:bg-blue-700 px-3.5 py-2 rounded-xl transition-colors shadow-sm">
            <Download size={13} /> Export CSV
          </button>
        </div>
      </div>

      {/* ── Stat cards ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {SUMMARY_STATS.map(({ label, value, change, positive, sub }) => (
          <div key={label} className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-4">
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-xl font-bold text-slate-800">{value}</span>
              <span className={`text-[10px] font-bold ${positive === true ? "text-emerald-500" : positive === false ? "text-red-500" : "text-slate-400"}`}>
                {change}
              </span>
            </div>
            <p className="text-[10px] text-slate-400 mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      {/* ── Scatter Plot ── */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
        <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-800">Engagement vs. Difficulty</h3>
            <p className="text-[11px] text-slate-400">Comparing how often questions are answered against their success rate.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500">
              <span className="w-3 h-3 rounded-full bg-slate-300 inline-block" /> Regular
            </span>
            <span className="flex items-center gap-1.5 text-[10px] font-semibold text-primary">
              <span className="w-3 h-3 rounded-full bg-primary inline-block" /> High Volume
            </span>
          </div>
        </div>
        <ScatterPlot points={graphPoints} />
      </div>

      {/* ── Two question tables ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Hardest */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden flex flex-col">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-50">
            <div className="flex items-center gap-2">
              <TrendingDown size={15} className="text-red-500" />
              <h3 className="text-xs font-bold text-slate-800">Top Hardest Questions</h3>
            </div>
            <span className="text-[10px] font-bold text-red-500 bg-red-50 border border-red-100 px-2 py-0.5 rounded-full">
              Action Required
            </span>
          </div>
          <div className="grid grid-cols-[1.5fr_1.5fr_1.5fr_1fr] gap-2 px-5 py-2 border-b border-slate-50">
            {["Question ID", "Topic", "Accuracy %", "Answered"].map((h) => (
              <p key={h} className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{h}</p>
            ))}
          </div>
          <div className="divide-y divide-slate-50 flex-1">
             {isHardestLoading ? (
                <div className="flex justify-center p-8"><Loader2 className="animate-spin text-slate-200" /></div>
             ) : hardestQuestions.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-400">No records found.</div>
             ) : (
                hardestQuestions.map((q) => (
                    <div key={q.question_id} className="grid grid-cols-[1.5fr_1.5fr_1.5fr_1fr] gap-2 items-center px-5 py-2.5 hover:bg-slate-50/60 transition-colors">
                        <span className="text-[11px] font-bold text-primary">{q.question_id}</span>
                        <span className="text-[11px] text-slate-600 truncate">{q.topic}</span>
                        <AccuracyBar pct={q.accuracy_percent} color="#ef4444" />
                        <span className="text-[11px] text-slate-500">{q.answered.toLocaleString()}</span>
                    </div>
                ))
             )}
          </div>
           {/* Hard Pagination */}
           {hardMeta && hardMeta.last_page > 1 && (
            <div className="px-5 py-3 border-t border-slate-50 flex items-center justify-between">
              <span className="text-[10px] text-slate-400">Page {hardPage} of {hardMeta.last_page}</span>
              <div className="flex gap-2">
                <button 
                  disabled={hardPage === 1}
                  onClick={() => setHardPage(p => p - 1)}
                  className="px-2 py-1 text-[10px] font-bold bg-slate-50 border border-slate-200 rounded-lg disabled:opacity-40"
                >
                    Prev
                </button>
                <button 
                  disabled={hardPage === hardMeta.last_page}
                  onClick={() => setHardPage(p => p + 1)}
                  className="px-2 py-1 text-[10px] font-bold bg-slate-50 border border-slate-200 rounded-lg disabled:opacity-40"
                >
                    Next
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Easiest */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden flex flex-col">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-50">
            <div className="flex items-center gap-2">
              <TrendingUp size={15} className="text-emerald-500" />
              <h3 className="text-xs font-bold text-slate-800">Top Easiest Questions</h3>
            </div>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
              Optimal Flow
            </span>
          </div>
          <div className="grid grid-cols-[1.5fr_1.5fr_1.5fr_1fr] gap-2 px-5 py-2 border-b border-slate-50">
            {["Question ID", "Topic", "Accuracy %", "Answered"].map((h) => (
              <p key={h} className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{h}</p>
            ))}
          </div>
          <div className="divide-y divide-slate-50 flex-1">
            {isEasiestLoading ? (
              <div className="flex justify-center p-8">
                <Loader2 size={24} className="animate-spin text-slate-300" />
              </div>
            ) : easiestQuestions.length === 0 ? (
               <div className="p-8 text-center text-xs text-slate-400">No records found.</div>
            ) : (
                easiestQuestions.map((q) => (
                <div key={q.question_id} className="grid grid-cols-[1.5fr_1.5fr_1.5fr_1fr] gap-2 items-center px-5 py-2.5 hover:bg-slate-50/60 transition-colors">
                    <span className="text-[11px] font-bold text-primary">{q.question_id}</span>
                    <span className="text-[11px] text-slate-600 truncate">{q.topic}</span>
                    <AccuracyBar pct={q.accuracy_percent} color="#22c55e" />
                    <span className="text-[11px] text-slate-500">{q.answered.toLocaleString()}</span>
                </div>
                ))
            )}
          </div>
          
          {/* Easy Pagination */}
          {easyMeta && easyMeta.last_page > 1 && (
            <div className="px-5 py-3 border-t border-slate-50 flex items-center justify-between">
              <span className="text-[10px] text-slate-400">Page {easyPage} of {easyMeta.last_page}</span>
              <div className="flex gap-2">
                <button 
                  disabled={easyPage === 1}
                  onClick={() => setEasyPage(p => p - 1)}
                  className="px-2 py-1 text-[10px] font-bold bg-slate-50 border border-slate-200 rounded-lg disabled:opacity-40"
                >
                    Prev
                </button>
                <button 
                  disabled={easyPage === easyMeta.last_page}
                  onClick={() => setEasyPage(p => p + 1)}
                  className="px-2 py-1 text-[10px] font-bold bg-slate-50 border border-slate-200 rounded-lg disabled:opacity-40"
                >
                    Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}