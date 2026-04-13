"use client";

import Link from "next/link";
import { ArrowLeft, MapPin, RotateCcw, TrendingUp } from "lucide-react";
import { ACCURACY_TREND, DEMO_MASTERY_TOPICS } from "@/lib/examData";
import { MasteryCard } from "@/components/ui/MasteryCard";

// ─── SVG Accuracy Trend Chart ─────────────────────────────────────────────────
function AccuracyChart() {
  const W = 600;
  const H = 200;
  const EXAM_DATE_IDX = 19; // Oct 20

  const vals = ACCURACY_TREND.map((d) => d.value);
  const max = 100;
  const min = 0;

  const pts = vals.map((v, i) => {
    const x = vals.length > 1 ? (i / (vals.length - 1)) * W : W / 2;
    const y = H - ((v - min) / (max - min)) * (H - 20) - 10;
    return { x, y };
  });

  const linePts = pts.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPts = [
    `0,${H}`,
    ...pts.map((p) => `${p.x},${p.y}`),
    `${W},${H}`,
  ].join(" ");

  const examX = pts[EXAM_DATE_IDX].x;

  // X-axis labels
  const xLabels = ACCURACY_TREND
    .map((d, i) => ({ label: d.label, x: pts[i].x }))
    .filter((d) => d.label !== "");

  // Y-axis gridlines
  const yLines = [0, 25, 50, 75, 100];

  return (
    <div className="relative w-full">
      <svg
        viewBox={`-40 -10 ${W + 60} ${H + 50}`}
        className="w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="areaGrad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Y-axis gridlines + labels */}
        {yLines.map((pct) => {
          const y = H - ((pct - min) / (max - min)) * (H - 20) - 10;
          return (
            <g key={pct}>
              <line x1="0" y1={y} x2={W} y2={y} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 4" />
              <text x="-8" y={y + 4} textAnchor="end" fontSize="11" fill="#94a3b8">{pct}%</text>
            </g>
          );
        })}

        {/* Exam date vertical dashed line */}
        <line x1={examX} y1={0} x2={examX} y2={H} stroke="#2563eb" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.5" />
        {/* Exam date label */}
        <rect x={examX - 32} y={-10} width={64} height={18} rx="9" fill="#2563eb" />
        <text x={examX} y={2} textAnchor="middle" fontSize="9" fill="white" fontWeight="700">EXAM DATE</text>

        {/* Area fill */}
        <polygon points={areaPts} fill="url(#areaGrad)" />

        {/* Line */}
        <polyline
          points={linePts}
          fill="none"
          stroke="#2563eb"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data dots (key points only) */}
        {[0, 9, 19, 29].map((i) => (
          <circle key={i} cx={pts[i].x} cy={pts[i].y} r="4" fill="#2563eb" stroke="white" strokeWidth="2" />
        ))}

        {/* X-axis labels */}
        {xLabels.map(({ label, x }) => (
          <text key={label} x={x} y={H + 28} textAnchor="middle" fontSize="10" fill="#94a3b8">
            {label}
          </text>
        ))}
      </svg>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ExamAnalyticsPage({ params }: { params: { id: string } }) {
  return (
    <div className="flex flex-col gap-6">
      {/* ── Back nav ── */}
      <div className="flex items-center gap-3">
        <Link
          href={`/user/history/${params.id}`}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-primary transition-colors"
        >
          <ArrowLeft size={14} />
          Back to Exam Result
        </Link>
        <span className="text-slate-200">/</span>
        <span className="text-xs text-slate-400">Analytics</span>
      </div>

      {/* ── Top stat cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Avg Accuracy */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
          <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest mb-1">Avg Accuracy</p>
          <p className="text-4xl font-bold text-slate-800 mb-1">78.4%</p>
          <div className="flex items-center gap-1">
            <TrendingUp size={12} className="text-emerald-500" />
            <span className="text-[11px] font-semibold text-emerald-500">+5.2% vs previous period</span>
          </div>
        </div>

        {/* Predictive Score */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
          <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest mb-1">Predictive Score</p>
          <div className="flex items-center gap-3 mb-1">
            <p className="text-4xl font-bold text-slate-800">Pass</p>
            <span className="text-[11px] font-semibold text-primary bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
              High Probability
            </span>
          </div>
          <p className="text-[11px] text-slate-400">Based on your last 15 simulations</p>
        </div>
      </div>

      {/* ── Accuracy Trend Chart ── */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 pt-4 pb-3">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-sm font-bold text-slate-800">Accuracy Trend (%)</h2>
            <p className="text-[11px] text-slate-400">Daily performance metric and exam distribution</p>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-primary">
            <span className="w-3 h-3 rounded-full bg-primary inline-block" />
            Exam Performance
          </div>
        </div>
        <AccuracyChart />
      </div>

      {/* ── Diagnostic Report (Smart Recommendation) ── */}
      <div className="relative bg-primary rounded-2xl px-6 py-6 overflow-hidden shadow-md">
        <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
          <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
            <rect x="10" y="10" width="80" height="80" rx="16" stroke="white" strokeWidth="6" />
            <path d="M30 50h40M50 30v40" stroke="white" strokeWidth="6" strokeLinecap="round" />
          </svg>
        </div>
        <div className="relative">
          <div className="flex items-center gap-1.5 mb-2">
            <MapPin size={12} className="text-blue-200" />
            <span className="text-[10px] font-semibold text-blue-200 uppercase tracking-widest">Smart Recommendation</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-wide">Diagnostic Report</h3>
          <p className="text-sm text-blue-100 mb-4 max-w-xs leading-relaxed">
            Based on your recent performance, we recommend focusing on Cardiovascular Medications today to boost your overall score by an estimated 4%.
          </p>
          <Link
            href="/dashboard/practice?topic=cardio-meds"
            className="inline-flex items-center gap-2 bg-white text-blue-700 text-xs font-semibold px-5 py-2.5 rounded-xl hover:bg-blue-50 transition-colors"
          >
            <RotateCcw size={13} />
            Start Again
          </Link>
        </div>
      </div>

      {/* ── Topic Mastery Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-4">
        {DEMO_MASTERY_TOPICS.map((t) => (
          <MasteryCard key={t.label} {...t} />
        ))}
      </div>
    </div>
  );
}