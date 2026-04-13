import { useState } from "react";
import toast from "react-hot-toast";
import {
  DailyProgress,
  DailyProgressResponse,
  PerformanceOverview,
} from "@/types/user/userDashboardTypes";
import {
  useGetDailyProgressQuery,
  useGetPerformanceDetailsQuery,
  useUpdateDailyGoalMutation,
} from "@/redux/features/api/user/userDashboardApi";
import AdjustDailyGoalSection from "@/components/user/dashboard/AdjustDailyGoalSection";

function LineChart({ data, color }: { data: number[]; color: string }) {
  const w = 400;
  const h = 90;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const pts = data.map((v, i) => {
    const x = data.length > 1 ? (i / (data.length - 1)) * w : w / 2;
    const y = h - ((v - min) / range) * (h - 12) - 6;
    return `${x},${y}`;
  });

  const area = [`0,${h}`, ...pts, `${w},${h}`].join(" ");

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="w-full h-20"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="lg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.15" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#lg)" />
      <polyline
        points={pts.join(" ")}
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {pts.map((pt, i) => {
        const [x, y] = pt.split(",").map(Number);
        return <circle key={i} cx={x} cy={y} r="3" fill={color} />;
      })}
    </svg>
  );
}

function DonutChart({ pct }: { pct: number }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  const off = c - (pct / 100) * c;
  return (
    <svg viewBox="0 0 100 100" className="w-32 h-32">
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke="#e2e8f0"
        strokeWidth="10"
      />
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke="#2563eb"
        strokeWidth="10"
        strokeDasharray={c}
        strokeDashoffset={off}
        strokeLinecap="round"
        transform="rotate(-90 50 50)"
      />
      <text
        x="50"
        y="56"
        textAnchor="middle"
        fontSize="18"
        fontWeight="700"
        fill="#1e293b"
      >
        {pct}%
      </text>
    </svg>
  );
}

const WEEK = [22, 30, 28, 50, 45, 62, 78];
const MONTH = [
  20, 25, 22, 30, 35, 32, 40, 45, 42, 50, 55, 52, 60, 62, 58, 65, 68, 64, 70,
  74, 71, 78, 80, 76, 82, 85, 81, 88, 91, 95,
];

type ProgressSectionProps = {
  chartTab: "week" | "month";
  setChartTab: (v: "week" | "month") => void;
};

const ProgressSection = ({ chartTab, setChartTab }: ProgressSectionProps) => {
  const { data: dailyProgressResponse, refetch: refetchDailyProgress } =
    useGetDailyProgressQuery();
  const dailyProgressData = dailyProgressResponse?.data;

  const { data: performanceDetailsResponse } = useGetPerformanceDetailsQuery({
    period: "7d",
  });
  const performanceDetails = performanceDetailsResponse?.data;

  const [updateDailyGoal, { isLoading: isUpdatingDailyGoal }] =
    useUpdateDailyGoalMutation();

  const DAY_LABELS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  const chartData = chartTab === "week" ? WEEK : MONTH;
  const dailyGoalMeta = dailyProgressData?.daily_goal as
    | DailyProgressResponse["daily_goal"]
    | undefined;
  const dailyProgress = dailyProgressData?.daily_progress as
    | DailyProgress
    | undefined;
  const completionPercentage = dailyProgress?.completion_percentage ?? 0;
  const answeredQuestions = dailyProgress?.answered_questions;
  const targetQuestions = dailyProgress?.target_questions;
  const overallAccuracy = performanceDetails?.overview.overall_accuracy as
    | PerformanceOverview["overall_accuracy"]
    | undefined;
  const overallAccuracyChange = performanceDetails?.overview
    .overall_accuracy_change as
    | PerformanceOverview["overall_accuracy_change"]
    | undefined;
  const isAccuracyUp =
    typeof overallAccuracyChange === "number"
      ? overallAccuracyChange >= 0
      : true;
  const accuracyChangeText =
    typeof overallAccuracyChange === "number"
      ? `${overallAccuracyChange > 0 ? "+" : ""}${overallAccuracyChange}%`
      : "+5.4%";
  const allowedOptions =
    dailyGoalMeta?.allowed_options && dailyGoalMeta.allowed_options.length > 0
      ? dailyGoalMeta.allowed_options
      : [10, 25, 50, 100, 150, 200];

  const handleSaveDailyGoal = (target: number) => {
    updateDailyGoal({ target_questions: target })
      .unwrap()
      .then(() => {
        toast.success("Daily goal updated.");
        refetchDailyProgress();
      })
      .catch((error: unknown) => {
        const apiError = error as { data?: { message?: string } };
        const message =
          apiError.data?.message || "Failed to update daily goal.";
        toast.error(message);
      });
  };
  return (
    <section className="space-y-8">
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
        Today&apos;s Progress
      </p>
      <div className="grid md:grid-cols-2 gap-3">
        <div className="bg-white rounded-2xl border border-slate-100 px-4 py-3 shadow-sm">
          <div className="flex items-center justify-between mb-1">
            <div>
              <p className="text-xs font-bold text-slate-700">
                Overall Accuracy
              </p>
              <p className="text-2xl font-bold text-slate-800">
                {overallAccuracy != null ? `${overallAccuracy}%` : "—"}
              </p>
              <p
                className={`text-sm md:text-md xl:text-lg font-semibold ${
                  isAccuracyUp ? "text-emerald-500" : "text-red-500"
                }`}
              >
                {accuracyChangeText} since last 7 days
              </p>
            </div>
            <div className="flex gap-1">
              {(["week", "month"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setChartTab(t)}
                  className={`text-sm md:text-md xl:text-lg px-2 py-0.5 rounded-lg font-medium transition-colors capitalize
                      ${chartTab === t ? "bg-primary text-white" : "bg-slate-100 text-slate-500"}`}
                >
                  {t === "week" ? "Week" : "Month"}
                </button>
              ))}
            </div>
          </div>
          <LineChart data={chartData} color="#2563eb" />
          {chartTab === "week" && (
            <div className="flex justify-between mt-1">
              {DAY_LABELS.map((d) => (
                <span key={d} className="text-[9px] text-slate-300">
                  {d}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 px-4 py-3 shadow-sm flex flex-col items-center justify-center gap-2">
          <p className="text-xs font-bold text-slate-700 self-start">
            Daily Goal
          </p>
          <DonutChart pct={completionPercentage} />
          <p className="text-sm md:text-md xl:text-lg text-slate-400 text-center">
            Daily Question Goal
            <br />
            {answeredQuestions != null && targetQuestions != null
              ? `Answered ${answeredQuestions} of ${targetQuestions} questions today`
              : "Best 50 questions in this week"}
          </p>
        </div>
      </div>
      <AdjustDailyGoalSection
        allowedOptions={allowedOptions}
        currentTarget={dailyGoalMeta?.current_target}
        isSaving={isUpdatingDailyGoal}
        onSave={handleSaveDailyGoal}
      />
    </section>
  );
};

export default ProgressSection;
