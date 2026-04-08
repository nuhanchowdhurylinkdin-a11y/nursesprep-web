"use client";

import Link from "next/link";
import { SlidersHorizontal, Download, TrendingDown, TrendingUp, ChevronRight } from "lucide-react";

// ─── Demo data ────────────────────────────────────────────────────────────────
const SCATTER_POINTS = [
  { difficulty: 8, engagement: 55, high: false },
  { difficulty: 18, engagement: 30, high: false },
  { difficulty: 22, engagement: 70, high: true },
  { difficulty: 30, engagement: 45, high: false },
  { difficulty: 38, engagement: 60, high: true },
  { difficulty: 45, engagement: 38, high: false },
  { difficulty: 52, engagement: 80, high: true },
  { difficulty: 58, engagement: 55, high: false },
  { difficulty: 65, engagement: 68, high: true },
  { difficulty: 72, engagement: 42, high: false },
  { difficulty: 78, engagement: 75, high: true },
  { difficulty: 82, engagement: 58, high: false },
  { difficulty: 88, engagement: 48, high: false },
  { difficulty: 92, engagement: 35, high: false },
  { difficulty: 96, engagement: 65, high: true },
];

const HARDEST = [
  { id: "Q-8492", topic: "Pharmacology", accuracy: 12.4, answered: 1240 },
  { id: "Q-7102", topic: "Cardiology", accuracy: 15.8, answered: 890 },
  { id: "Q-1294", topic: "Neurology", accuracy: 18.1, answered: 2105 },
  { id: "Q-3342", topic: "Pediatrics", accuracy: 19.5, answered: 453 },
  { id: "Q-9011", topic: "Pharmacology", accuracy: 21.0, answered: 3461 },
];

const EASIEST = [
  { id: "Q-1004", topic: "Anatomy", accuracy: 98.2, answered: 5102 },
  { id: "Q-2201", topic: "Ethics", accuracy: 94.8, answered: 8230 },
  { id: "Q-4452", topic: "Genetics", accuracy: 92.1, answered: 1450 },
  { id: "Q-6603", topic: "Nutrition", accuracy: 90.5, answered: 4551 },
  { id: "Q-0112", topic: "Psychiatry", accuracy: 88.7, answered: 1892 },
];

const SUMMARY_STATS = [
  { label: "Avg. Accuracy", value: "68.4%", change: "-1.2%", positive: false, sub: "vs. 69.6% last month" },
  { label: "Questions Analyzed", value: "4,250", change: "+5.0%", positive: true, sub: "Across 10 categories" },
  { label: "Total Responses", value: "124,892", change: "+12.4%", positive: true, sub: "Engagement is growing" },
  { label: "Flagged Items", value: "28", change: "0%", positive: null, sub: "Requires review soon" },
];

// ─── Scatter Plot ─────────────────────────────────────────────────────────────
function ScatterPlot() {
  const W = 500;
  const H = 180;
  const PAD = { left: 40, right: 10, top: 10, bottom: 30 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const yLines = [0, 25, 50, 75, 100];
  const xLines = [0, 25, 50, 75, 100];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" preserveAspectRatio="xMidYMid meet">
      {/* Y gridlines + labels */}
      {yLines.map((pct) => {
        const y = PAD.top + innerH - (pct / 100) * innerH;
        return (
          <g key={pct}>
            <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} stroke="#f1f5f9" strokeWidth="1" />
            <text x={PAD.left - 6} y={y + 4} textAnchor="end" fontSize="9" fill="#cbd5e1">{pct}</text>
          </g>
        );
      })}

      {/* X gridlines + labels */}
      {xLines.map((pct) => {
        const x = PAD.left + (pct / 100) * innerW;
        return (
          <g key={pct}>
            <line x1={x} y1={PAD.top} x2={x} y2={PAD.top + innerH} stroke="#f1f5f9" strokeWidth="1" />
            <text x={x} y={H - 6} textAnchor="middle" fontSize="9" fill="#cbd5e1">{pct}%</text>
          </g>
        );
      })}

      {/* X axis label */}
      <text x={PAD.left + innerW / 2} y={H - 1} textAnchor="middle" fontSize="9" fill="#94a3b8">Difficulty (Accuracy %)</text>

      {/* Y axis label */}
      <text
        x={10}
        y={PAD.top + innerH / 2}
        textAnchor="middle"
        fontSize="9"
        fill="#94a3b8"
        transform={`rotate(-90, 10, ${PAD.top + innerH / 2})`}
      >
        Engagement
      </text>

      {/* Data points */}
      {SCATTER_POINTS.map((pt, i) => {
        const cx = PAD.left + (pt.difficulty / 100) * innerW;
        const cy = PAD.top + innerH - (pt.engagement / 100) * innerH;
        const r = pt.high ? 8 : 5;
        const fill = pt.high ? "rgba(37,99,235,0.85)" : "rgba(148,163,184,0.6)";
        return <circle key={i} cx={cx} cy={cy} r={r} fill={fill} />;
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
  return (
    <div className=" mx-auto flex flex-col gap-6">

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-400 flex-wrap">
        <Link href="/admin" className="hover:text-blue-600 transition-colors">Home</Link>
        <ChevronRight size={11} />
        <Link href="/admin/analytics" className="hover:text-blue-600 transition-colors">Reports</Link>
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
            <span className="flex items-center gap-1.5 text-[10px] font-semibold text-blue-600">
              <span className="w-3 h-3 rounded-full bg-primary inline-block" /> High Volume
            </span>
          </div>
        </div>
        <ScatterPlot />
      </div>

      {/* ── Two question tables ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Hardest */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-50">
            <div className="flex items-center gap-2">
              <TrendingDown size={15} className="text-red-500" />
              <h3 className="text-xs font-bold text-slate-800">Top 10 Hardest Questions</h3>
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
          <div className="divide-y divide-slate-50">
            {HARDEST.map((q) => (
              <div key={q.id} className="grid grid-cols-[1.5fr_1.5fr_1.5fr_1fr] gap-2 items-center px-5 py-2.5 hover:bg-slate-50/60 transition-colors">
                <span className="text-[11px] font-bold text-blue-600">{q.id}</span>
                <span className="text-[11px] text-slate-600 truncate">{q.topic}</span>
                <AccuracyBar pct={q.accuracy} color="#ef4444" />
                <span className="text-[11px] text-slate-500">{q.answered.toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="px-5 py-3 border-t border-slate-50">
            <button className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors">
              View All Hard Questions
            </button>
          </div>
        </div>

        {/* Easiest */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-50">
            <div className="flex items-center gap-2">
              <TrendingUp size={15} className="text-emerald-500" />
              <h3 className="text-xs font-bold text-slate-800">Top 10 Easiest Questions</h3>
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
          <div className="divide-y divide-slate-50">
            {EASIEST.map((q) => (
              <div key={q.id} className="grid grid-cols-[1.5fr_1.5fr_1.5fr_1fr] gap-2 items-center px-5 py-2.5 hover:bg-slate-50/60 transition-colors">
                <span className="text-[11px] font-bold text-blue-600">{q.id}</span>
                <span className="text-[11px] text-slate-600 truncate">{q.topic}</span>
                <AccuracyBar pct={q.accuracy} color="#22c55e" />
                <span className="text-[11px] text-slate-500">{q.answered.toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="px-5 py-3 border-t border-slate-50">
            <button className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors">
              View All Easy Questions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}