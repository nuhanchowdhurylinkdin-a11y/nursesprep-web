import {
  ClipboardList,
  SquareKanban,
  BadgeCheck,
  CalendarDays,
  AlertTriangle,
  ArrowRight,
  PlayCircle,
  Stethoscope,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { TodaysFocus, UserDashboard } from "@/types/user/userDashboardTypes";
import {
  useGetTodaysFocusQuery,
  useGetDailyProgressQuery,
  useGetUserDashboardQuery,
} from "@/redux/features/api/user/userDashboardApi";
import { useCreatePracticeSessionMutation } from "@/redux/features/api/user/practiceSessionApi";

const PENDING_SESSION_STORAGE_KEY = "hyzee.pendingPracticeSession";

export default function PerformanceSummary() {
  const router = useRouter();
  const { data: dashboardResponse } = useGetUserDashboardQuery();
  const { data: todaysFocusResponse } = useGetTodaysFocusQuery();
  const { data: dailyProgressResponse } = useGetDailyProgressQuery();

  const [createPracticeSession, { isLoading: isStartingRecommendation }] =
    useCreatePracticeSessionMutation();

  const dashboard = dashboardResponse?.data as UserDashboard | undefined;
  const examReadiness = todaysFocusResponse?.data?.exam_readiness as
    | TodaysFocus["exam_readiness"]
    | undefined;
  const dailyProgressData = dailyProgressResponse?.data;
  const streak = dailyProgressData?.streak;
  const weeklyPerformance = dailyProgressData?.weekly_performance;
  const smartRecommendation = todaysFocusResponse?.data?.smart_recommendation;
  const accuracy = dashboard?.performance_summary?.accuracy;
  const examsTotal = dashboard?.performance_summary?.exams_total;
  const focusTitle = dashboard?.performance_summary?.focus_needed?.title;
  const focusAverageScore =
    dashboard?.performance_summary?.focus_needed?.average_score;

  const examReadinessPercentage = examReadiness?.percentage;
  const examReadinessChange = examReadiness?.change_percentage;
  const isExamReadinessUp =
    typeof examReadinessChange === "number" ? examReadinessChange >= 0 : true;
  const examReadinessChangeText =
    typeof examReadinessChange === "number"
      ? `${examReadinessChange > 0 ? "+" : ""}${examReadinessChange}%`
      : "+5%";
  const streakDays = streak?.current_days ?? 12;
  const streakMessage = streak?.message ?? "Keep it up, Nurse Sarah!";
  const weeklyTotal = weeklyPerformance?.total_answered ?? 324;
  const weeklyChange = weeklyPerformance?.change_percentage ?? 12;
  const weeklyChangeText = `${weeklyChange > 0 ? "+" : ""}${weeklyChange}%`;
  const weeklySeries = weeklyPerformance?.series ?? [];
  const weeklyChartData =
    weeklySeries.length > 0
      ? weeklySeries
      : [
          { label: "M", answered_questions: 40 },
          { label: "T", answered_questions: 55 },
          { label: "W", answered_questions: 45 },
          { label: "T", answered_questions: 70 },
          { label: "F", answered_questions: 60 },
          { label: "S", answered_questions: 80 },
          { label: "S", answered_questions: 65 },
        ];
  const weeklyMaxAnswered = Math.max(
    1,
    ...weeklyChartData.map((item) => item.answered_questions),
  );
  const recommendationTitle =
    smartRecommendation?.title ?? "Targeted: Cardio Meds";
  const recommendationDescription =
    smartRecommendation?.description ??
    "Based on your recent performance, we recommend focusing on Cardiovascular Medications today to boost your overall score by an estimated 4%.";
  const recommendationQuestionCount =
    smartRecommendation?.action?.question_count ??
    smartRecommendation?.question_count ??
    20;

  const licenseType = (dashboard as any)?.welcome?.license_type || "RN";

  const handleStartRecommendation = async () => {
    const action = smartRecommendation?.action;

    if (!action?.category_id || !action?.topic_id) {
      toast.error("Recommendation data is missing. Please try again.");
      return;
    }

    try {
      const mode = action.mode === "exam" ? "exam" : "practice";

      const response = await createPracticeSession({
        mode,
        category_id: action.category_id,
        topic_id: action.topic_id,
        license_type: licenseType,
        question_count: String(action.question_count ?? recommendationQuestionCount),
        randomize: Boolean(action.randomize),
      }).unwrap();

      if (!response?.data?.questions || response.data.questions.length === 0) {
        toast.error("No questions found for this recommendation.");
        return;
      }

      sessionStorage.setItem(
        PENDING_SESSION_STORAGE_KEY,
        JSON.stringify(response.data),
      );

      router.push("/user/practice");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to start recommended quiz.");
    }
  };

  const stats = [
    {
      label: "Accuracy",
      value: typeof accuracy === "number" ? `${accuracy.toFixed(1)}%` : "84.2%",
      change: "+2%",
      up: true,
      icon: (
        <SquareKanban
          className="fill-primary text-white rotate-180"
          size={32}
        />
      ),
    },
    {
      label: "Exams",
      value: typeof examsTotal === "number" ? String(examsTotal) : "12",
      sub: "Total",
      icon: <ClipboardList className="fill-primary text-white" size={32} />,
    },
    {
      label: "Exam Readiness",
      value:
        typeof examReadinessPercentage === "number"
          ? `${examReadinessPercentage}%`
          : "72%",
      change: examReadinessChangeText,
      up: isExamReadinessUp,
      icon: <BadgeCheck className="fill-primary text-white" size={32} />,
    },
  ];

  return (
    <section className="flex flex-col gap-3 md:gap-5">
      <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest md:mb-3">
        Performance Summary
      </p>
      <div className="grid md:grid-cols-3 gap-3">
        {stats.map(({ label, value, change, sub, up, icon: Icon }) => (
          <div
            key={label}
            className="bg-white rounded-3xl border border-slate-100 px-8 py-5 shadow-sm flex items-center gap-6"
          >
            <div
              className={`w-10 h-10 md:w-14 md:h-14 rounded-full flex items-center justify-center shrink-0 bg-blue-300/30 p-2}`}
            >
              {Icon}
            </div>
            <div className="min-w-0">
              <p className="text-sm text-gray-600 font-medium truncate">
                {label}
              </p>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-xl md:text-2xl font-bold text-slate-800">
                  {value}
                </span>
                {sub && <span className="text-sm text-slate-400">{sub}</span>}
                {change && (
                  <span
                    className={`text-sm  font-semibold ${up ? "text-emerald-500" : "text-red-500"}`}
                  >
                    {up ? "↑" : "↓"}
                    {change}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <div className="bg-white rounded-3xl border border-slate-100 px-8 py-3 shadow-sm flex items-center gap-6">
          <div className="w-12 h-12 md:w-18 md:h-18 rounded-3xl p-1 bg-orange-50 flex items-center justify-center shrink-0 text-2xl">
            <CalendarDays className=" text-[#F97316]" size={32} />
          </div>
          <div>
            <p className="text-xl md:text-2xl font-bold text-slate-800">
              {streakDays} Day Streak
            </p>
            <p className="text-sm  text-gray-5 text-[#4C669A]">
              {streakMessage}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border px-8 py-4 border-slate-100  shadow-sm">
          <p className="text-sm  text-slate-400 font-medium ">
            Weekly Performance
          </p>
          <div className="flex items-center justify-between  gap-2 mb-2 ">
            <div>
              <span className="text-xl md:text-2xl font-bold text-slate-800">
                {weeklyTotal}
              </span>
              <span className="text-sm  pt-2 text-emerald-500 font-semibold">
                {weeklyChangeText} vs last week
              </span>
            </div>
            <div>
              <Image
                src="/icons/dashboard/chart.svg"
                alt="Chart"
                width={64}
                height={64}
              />
            </div>
          </div>
          <div className="flex items-end gap-1 ">
            {weeklyChartData.map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-0.5 flex-1"
              >
                <div
                  className="w-full rounded-sm bg-primary"
                  style={{
                    height: `${(item.answered_questions / weeklyMaxAnswered) * 100}%`,
                  }}
                />
                <span className="text-[8px] text-gray-500">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl border border-red-100 px-4 py-3 shadow-sm flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 md:w-12 md:h-12 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
            <AlertTriangle className="text-red-500" />
          </div>
          <div className="min-w-0">
            <p className="text-sm md:text-md xl:text-lg  font-semibold text-red-500 uppercase tracking-wider">
              Focus Needed
            </p>
            <p className="text-sm md:text-md xl:text-lg  font-bold text-slate-800">
              {focusTitle || "Pharmacology, Cardiac"}
            </p>
            <p className="text-[11px] text-slate-400">
              {typeof focusAverageScore === "number"
                ? `Average score: ${focusAverageScore}%`
                : "Average score: 62% (Threshold 75%)"}
            </p>
          </div>
        </div>
        <span className="text-sm md:text-md xl:text-lg  font-bold text-red-500 shrink-0">
          ↓5%
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Link
          href="/user/practice"
          className="group bg-[#0F49BD] hover:bg-blue-700 text-white rounded-2xl px-5 py-6 flex items-center justify-between shadow-md transition-colors"
        >
          <div className="text-left">
            <p className="text-sm md:text-md xl:text-lg  font-bold">
              Start Practice
            </p>
            <p className="text-[11px] text-blue-200">
              Custom focus & daily goals
            </p>
          </div>
          <div className="w-9 h-9 md:w-12 md:h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            <PlayCircle size={16} className="ml-0.5" />
          </div>
        </Link>
        <Link
          href="/user/practice"
          className="bg-slate-900 hover:bg-slate-800 text-white rounded-2xl px-5 py-4 flex items-center justify-between shadow-md transition-colors"
        >
          <div className="text-left">
            <p className="text-sm md:text-md xl:text-lg  font-bold">
              Take Exam
            </p>
            <p className="text-[11px] text-slate-400">
              Simulated NCLEX conditions
            </p>
          </div>
          <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
            <Image
              src="/icons/dashboard/clock.svg"
              alt="Clock"
              width={16}
              height={16}
            />
          </div>
        </Link>
      </div>
      <div className="relative bg-[#0F49BD] rounded-2xl px-6 py-5 overflow-hidden shadow-md">
        <div className="absolute -right-4 -bottom-16 -translate-y-1/2 opacity-10 pointer-events-none">
          <Image
            src="/icons/dashboard/medical-information.svg"
            alt="Smart Recommendation"
            width={90}
            height={90}
          />
        </div>
        <div className="relative">
          <div className="flex items-center gap-1.5 mb-1">
            <Image
              src="/icons/dashboard/psychology.svg"
              alt="Smart Recommendation"
              width={12}
              height={12}
              className="text-white"
            />
            <span className="text-sm  font-semibold text-blue-200 ">
              Smart Recommendation
            </span>
          </div>
          <h3 className="text-lg font-bold text-white mb-1">
            {recommendationTitle}
          </h3>
          <p className="text-xs text-blue-100 mb-3 max-w-xs leading-relaxed">
            {recommendationDescription}
          </p>
          <button
            type="button"
            onClick={handleStartRecommendation}
            disabled={isStartingRecommendation}
            className="inline-flex items-center gap-2 bg-white text-blue-700 text-xs font-semibold px-4 py-2 rounded-xl hover:bg-blue-50 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <ArrowRight size={13} />
            Start {recommendationQuestionCount}-Question Quiz
          </button>
        </div>
      </div>
      <button className="flex items-center justify-between bg-slate-50 rounded-2xl border border-slate-100 px-4 py-3.5 shadow-sm hover:shadow-md hover:border-blue-200 transition-all group">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shrink-0">
            <Stethoscope className="text-white" size={17} />
          </div>
          <div className="text-left">
            <p className="text-sm  font-semibold text-blue-500">
              Personalized Path
            </p>
            <p className="text-sm md:text-md xl:text-lg  font-bold text-slate-800">
              Optimize Today&apos;s Study
            </p>
          </div>
        </div>
        <ArrowRight
          size={36}
          className="text-primary bg-white border  border-white p-2 rounded-full  group-hover:text-blue-500 transition-colors"
        />
      </button>
    </section>
  );
}
