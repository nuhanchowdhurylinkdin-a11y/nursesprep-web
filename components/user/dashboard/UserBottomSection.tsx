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
import { TopicMastery } from "@/types/user/userDashboardTypes";
import { useGetPerformanceDetailsQuery } from "@/redux/features/api/user/userDashboardApi";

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

const FALLBACK_TOPICS = [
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

function formatSecondsToMinutesSeconds(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);
  return `${minutes}m ${seconds}s`;
}

function mapTopicMasteryToDisplay(topics: TopicMastery[]) {
  if (topics.length === 0) {
    return FALLBACK_TOPICS;
  }

  return topics.map((topic) => {
    let color = "#2563eb";
    let icon = BookOpen;
    let iconBg = "bg-blue-50";
    let iconColor = "text-primary";
    let statusColor = "text-emerald-600";
    let statusLabel = "Strong";

    if (topic.status === "needs_attention") {
      color = "#ef4444";
      icon = ClipboardList;
      iconBg = "bg-red-50";
      iconColor = "text-red-500";
      statusColor = "text-red-500";
      statusLabel = "Needs Attention";
    } else if (topic.status === "moderate") {
      color = "#f59e0b";
      icon = ShieldAlert;
      iconBg = "bg-amber-50";
      iconColor = "text-amber-500";
      statusColor = "text-amber-500";
      statusLabel = "Moderate";
    }

    return {
      name: topic.topic_name,
      pct: topic.accuracy_rate,
      color,
      icon,
      iconBg,
      iconColor,
      status: statusLabel,
      note: topic.insight,
      statusColor,
    };
  });
}

export default function UserBottomSection() {
  const { data: performanceDetailsResponse } = useGetPerformanceDetailsQuery({
    period: "7d",
  });
  const performanceDetails = performanceDetailsResponse?.data;

  const performanceOverview = performanceDetails?.overview;
  const topicMastery = performanceDetails?.topic_mastery as
    | TopicMastery[]
    | undefined;
  const timePerQuestionSeconds = performanceOverview?.time_per_question_seconds;
  const timePerQuestionImprovement =
    performanceOverview?.time_per_question_improvement;
  const studyHours = performanceOverview?.study_hours;
  const topics =
    topicMastery && topicMastery.length > 0
      ? mapTopicMasteryToDisplay(topicMastery)
      : FALLBACK_TOPICS;

  const timeLabel =
    timePerQuestionSeconds != null
      ? formatSecondsToMinutesSeconds(timePerQuestionSeconds)
      : "1m 12s";

  const improvementLabel =
    typeof timePerQuestionImprovement === "number"
      ? `${timePerQuestionImprovement}% Improvement`
      : "6% Improvement";

  return (
    <div className="flex flex-col gap-5">
      <section>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
          Detailed Performance
        </p>

        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="bg-white rounded-2xl border border-slate-100 px-4 py-3.5 shadow-sm">
            <div className="flex items-center gap-1.5 mb-1">
              <Timer size={14} className="text-slate-400" />
              <p className="text-[10px] text-slate-400 font-medium">
                Time / Question
              </p>
            </div>
            <p className="text-2xl font-bold text-slate-800">{timeLabel}</p>
            <span className="inline-block mt-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              {improvementLabel}
            </span>
          </div>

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
            <p className="text-2xl font-bold text-slate-800">
              {studyHours != null ? `${studyHours} hrs` : "4.5 hrs"}
            </p>
            <span className="text-[10px] text-slate-400">This week</span>
          </div>
        </div>
      </section>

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
          {topics.map(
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
    </div>
  );
}
