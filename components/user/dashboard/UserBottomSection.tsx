"use client";

import {
  Timer,
  BookOpen,
  ShieldAlert,
  ClipboardList,
  CheckCircle,
  Trophy,
  TrendingUp,
} from "lucide-react";

// ─── Tiny sparkline for study hours ───────────────────────────────────────
function Sparkline({ data, color }: { data: number[]; color: string }) {
  const w = 80;
  const h = 32;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = data.length > 1 ? (i / (data.length - 1)) * w : w / 2;
    const y = h - ((v - min) / range) * (h - 4) - 2;
    return `${x},${y}`;
  });
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-16 h-8">
      <polyline
        points={pts.join(" ")}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ─── Progress Bar ─────────────────────────────────────────────────────────
function ProgressBar({ pct, color }: { pct: number; color: string }) {
  return (
    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{ width: `${pct}%`, backgroundColor: color }}
      />
    </div>
  );
}

const TOPICS = [
  {
    name: "Pharmacological Therapies",
    pct: 82,
    color: "#2563eb",
    icon: BookOpen,
    iconBg: "bg-blue-50",
    iconColor: "text-primary",
    status: "Strong",
    note: "You're nearly ready for advanced NCLEX dosage calc questions.",
    statusColor: "text-emerald-600",
  },
  {
    name: "Safety and Infection Control",
    pct: 65,
    color: "#f59e0b",
    icon: ShieldAlert,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-500",
    status: "Moderate",
    note: "Review correct precautions and sterile technique.",
    statusColor: "text-amber-500",
  },
  {
    name: "Management of Care",
    pct: 48,
    color: "#ef4444",
    icon: ClipboardList,
    iconBg: "bg-red-50",
    iconColor: "text-red-500",
    status: "Needs Attention",
    note: "Focus on delegated documentation frameworks.",
    statusColor: "text-red-500",
  },
];

const ACTIVITIES = [
  {
    icon: CheckCircle,
    iconBg: "bg-blue-50",
    iconColor: "text-primary",
    title: "Completed Cardiac Quiz",
    sub: "Score: 87% · 15 questions",
    time: "2 min ago",
  },
  {
    icon: BookOpen,
    iconBg: "bg-indigo-50",
    iconColor: "text-indigo-600",
    title: "Viewed Lab Values Flashcards",
    sub: "Reviewed 24 cards in 8 minutes",
    time: "1 hr ago",
  },
  {
    icon: Trophy,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-500",
    title: "Achievement Unlocked",
    sub: "10 Day Streak · 2 week award earned",
    time: "Yesterday",
  },
];

export default function UserBottomSection() {
  return (
    <div className="flex flex-col gap-5">
      {/* ── Detailed Performance ─────────────────────────── */}
      <section>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
          Detailed Performance
        </p>

        <div className="grid grid-cols-2 gap-3 mb-3">
          {/* Time / Question */}
          <div className="bg-white rounded-2xl border border-slate-100 px-4 py-3.5 shadow-sm">
            <div className="flex items-center gap-1.5 mb-1">
              <Timer size={14} className="text-slate-400" />
              <p className="text-[10px] text-slate-400 font-medium">
                Time / Question
              </p>
            </div>
            <p className="text-2xl font-bold text-slate-800">1m 12s</p>
            <span className="inline-block mt-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              6% Improvement
            </span>
          </div>

          {/* Study Hours */}
          <div className="bg-white rounded-2xl border border-slate-100 px-4 py-3.5 shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1.5">
                <TrendingUp size={14} className="text-slate-400" />
                <p className="text-[10px] text-slate-400 font-medium">
                  Study Hours
                </p>
              </div>
              <Sparkline data={[2, 3.5, 2.5, 4, 3, 5, 4.5]} color="#2563eb" />
            </div>
            <p className="text-2xl font-bold text-slate-800">4.5 hrs</p>
            <span className="text-[10px] text-slate-400">This week</span>
          </div>
        </div>
      </section>

      {/* ── Topic Mastery ─────────────────────────────────── */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
            Topic Mastery
          </p>
          <button className="text-xs font-semibold text-primary hover:text-blue-700 transition-colors">
            View Details
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {TOPICS.map(
            ({
              name,
              pct,
              color,
              icon: Icon,
              iconBg,
              iconColor,
              status,
              note,
              statusColor,
            }) => (
              <div
                key={name}
                className="bg-white rounded-2xl border border-slate-100 px-4 py-4 shadow-sm"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}
                    >
                      <Icon className={iconColor} size={15} />
                    </div>
                    <p className="text-xs font-bold text-slate-800 leading-tight">
                      {name}
                    </p>
                  </div>
                  <span className="text-base font-bold text-slate-800 shrink-0 ml-2">
                    {pct}%
                  </span>
                </div>
                <ProgressBar pct={pct} color={color} />
                <div className="flex items-start gap-1 mt-2">
                  <span
                    className={`text-[10px] font-semibold shrink-0 ${statusColor}`}
                  >
                    {status}:
                  </span>
                  <span className="text-[10px] text-slate-400 leading-snug">
                    {note}
                  </span>
                </div>
              </div>
            ),
          )}
        </div>
      </section>

      {/* ── Recent Activity ───────────────────────────────── */}
      <section>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
          Recent Activity
        </p>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-50">
          {ACTIVITIES.map(
            ({ icon: Icon, iconBg, iconColor, title, sub, time }, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-3.5">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}
                >
                  <Icon className={iconColor} size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-800 truncate">
                    {title}
                  </p>
                  <p className="text-[10px] text-slate-400 truncate">{sub}</p>
                </div>
                <span className="text-[10px] text-slate-300 shrink-0 whitespace-nowrap">
                  {time}
                </span>
              </div>
            ),
          )}
        </div>
      </section>
    </div>
  );
}
