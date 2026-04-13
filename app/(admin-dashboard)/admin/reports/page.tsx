"use client";

import Link from "next/link";
import { Download, Eye, Clock, Award, AlertCircle, ChevronDown, Info, Loader2 } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { GroupedBarChart } from "@/components/ui/charts/GroupedBarChart";
import { WeaknessBar } from "@/components/ui/charts/WeaknessBar";
import { 
  useGetStudentStatsQuery,
  useGetSuccessOverviewQuery,
  useGetCategoryWeaknessQuery,
  useGetRecentStudentPerformanceQuery 
} from "@/redux/features/api/admin/adminStudentReportApi";
import { useState } from "react";

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function StudentAnalyticsPage() {
  const [timeRange, setTimeRange] = useState("year");

  // API Queries
  const { data: statsRes, isLoading: isStatsLoading } = useGetStudentStatsQuery();
  const { data: successRes, isLoading: isSuccessLoading } = useGetSuccessOverviewQuery({ timeRange });
  const { data: weaknessRes, isLoading: isWeaknessLoading } = useGetCategoryWeaknessQuery({ timeRange: "all" });
  const { data: recentRes, isLoading: isRecentLoading } = useGetRecentStudentPerformanceQuery();

  const stats = statsRes?.data;
  const successData = successRes?.data;
  const weaknessData = weaknessRes?.data?.weakest_categories ?? [];
  const recentCohorts = recentRes?.data?.recent ?? [];

  // Transform Success Overview data for the chart
  const transformedChartData = successData?.chart ? Object.values(
    successData.chart.reduce((acc: any, item: any) => {
      if (!acc[item.month]) {
        acc[item.month] = { month: item.month, rn: 0, lpn: 0 };
      }
      if (item.license_type === "RN") acc[item.month].rn = item.pass_rate;
      if (item.license_type === "LPN") acc[item.month].lpn = item.pass_rate;
      return acc;
    }, {})
  ).sort((a: any, b: any) => {
      // Simple month sorting - assuming they come in order or labels are comparable
      const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
      return months.indexOf(a.month.toUpperCase()) - months.indexOf(b.month.toUpperCase());
  }) as { month: string; rn: number; lpn: number }[] : [];

  const STAT_CARDS = [
    { 
      icon: Clock, 
      iconBg: "bg-blue-50", 
      iconColor: "text-primary", 
      label: "Avg. Time to Pass", 
      value: stats?.avg_time_to_pass ? `${stats.avg_time_to_pass.days} Days` : "0 Days", 
      change: stats?.avg_time_to_pass?.trend_percent ? `${stats.avg_time_to_pass.trend_percent > 0 ? "+" : ""}${stats.avg_time_to_pass.trend_percent}%` : null, 
      positive: (stats?.avg_time_to_pass?.trend_percent ?? 0) < 0, // Lower is better for time to pass
      sub: "v.s. previous period" 
    },
    { 
      icon: Award, 
      iconBg: "bg-emerald-50", 
      iconColor: "text-emerald-600", 
      label: "Highest Scoring Topic", 
      value: `${stats?.highest_scoring_topic?.score ?? 0}%`, 
      highlight: stats?.highest_scoring_topic?.name ?? "N/A", 
      sub: null, 
      change: null 
    },
    { 
      icon: AlertCircle, 
      iconBg: "bg-red-50", 
      iconColor: "text-red-500", 
      label: "Lowest Scoring Topic", 
      value: `${stats?.lowest_scoring_topic?.score ?? 0}%`, 
      highlight: stats?.lowest_scoring_topic?.name ?? "N/A", 
      highlightColor: "text-red-500", 
      sub: null, 
      change: null 
    },
  ];

  if (isStatsLoading || isSuccessLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-3">
        <Loader2 className="animate-spin text-primary" size={40} />
        <p className="text-sm font-bold text-slate-500">Loading analytics...</p>
      </div>
    );
  }

  return (
    <div className=" mx-auto flex flex-col gap-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-1">Analytics Dashboard</p>
          <h1 className="text-2xl font-bold text-slate-800">Student Performance Analytics</h1>
          <p className="text-sm text-slate-400 mt-0.5">Real-time insights into student success rates and curriculum effectiveness.</p>
        </div>
        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <div className="relative group">
            <button className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-200 px-3.5 py-2 rounded-xl hover:border-blue-300 transition-all">
              {timeRange === "year" ? "Last 12 Months" : "Last 6 Months"} <ChevronDown size={12} />
            </button>
            <div className="absolute top-full right-0 mt-2 w-40 bg-white border border-slate-100 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 overflow-hidden">
                <button onClick={() => setTimeRange("year")} className="w-full text-left px-4 py-2.5 text-xs font-medium text-slate-600 hover:bg-slate-50">Last 12 Months</button>
                <button onClick={() => setTimeRange("6months")} className="w-full text-left px-4 py-2.5 text-xs font-medium text-slate-600 hover:bg-slate-50">Last 6 Months</button>
            </div>
          </div>
          <Link href="/admin/reports/questions" className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-200 px-3.5 py-2 rounded-xl hover:border-blue-300 transition-all">
            <Eye size={13} /> View Question Metrics
          </Link>
          <button className="flex items-center gap-1.5 text-xs font-semibold text-white bg-primary hover:bg-blue-700 px-3.5 py-2 rounded-xl transition-colors shadow-sm">
            <Download size={13} /> Download Report
          </button>
        </div>
      </div>

      {/* ── Stat cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {STAT_CARDS.map(({ icon: Icon, iconBg, iconColor, label, value, change, positive, sub, highlight, highlightColor }) => (
          <div key={label} className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">{label}</p>
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${iconBg}`}>
                <Icon size={14} className={iconColor} />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-slate-800">{value}</span>
              {change && (
                <span className={`text-xs font-semibold ${positive ? "text-emerald-500" : "text-red-500"}`}>
                  {change}
                </span>
              )}
            </div>
            {highlight && (
              <p className={`text-xs font-semibold mt-1 ${highlightColor ?? "text-emerald-600"}`}>{highlight}</p>
            )}
            {sub && <p className="text-[10px] text-slate-400 mt-1">{sub}</p>}
          </div>
        ))}
      </div>

      {/* ── Charts row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* LPN vs RN grouped bar */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
          <div className="flex items-start justify-between mb-3 border-b border-slate-50 pb-3">
            <div>
              <h3 className="text-sm md:text-lg font-bold text-slate-800">LPN vs RN Success Overview</h3>
              <p className="text-xs md:text-sm text-slate-400">Comparative success rates & mock exam scores</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-[10px] font-semibold text-slate-600">
                <span className="w-3 h-3 rounded-sm bg-primary inline-block" /> RN
              </span>
              <span className="flex items-center gap-1 text-[10px] font-semibold text-slate-500">
                <span className="w-3 h-3 rounded-sm bg-slate-300 inline-block" /> LPN
              </span>
            </div>
          </div>
          <div className="h-[200px]">
             {transformedChartData.length > 0 && <GroupedBarChart LPN_RN_DATA={transformedChartData} />}
          </div>
          <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-slate-50">
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">RN Avg Score</p>
              <p className="text-xl font-bold text-primary">{successData?.rn?.avg_score ?? 0}%</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">LPN Avg Score</p>
              <p className="text-xl font-bold text-slate-500">{successData?.lpn?.avg_score ?? 0}%</p>
            </div>
          </div>
        </div>

        {/* Category Weakness */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm md:text-lg font-bold text-slate-800">Category Weakness Analysis</h3>
              <p className="text-xs md:text-sm text-slate-400">Identify categories with lowest student accuracy.</p>
            </div>
          </div>
          <div className="flex space-y-4 flex-col gap-3 flex-1">
            {isWeaknessLoading ? (
                <div className="flex justify-center p-10"><Loader2 className="animate-spin text-slate-300" /></div>
            ) : weaknessData.length === 0 ? (
                <div className="text-center py-10 text-xs text-slate-400 italic">No weakness data available.</div>
            ) : (
                weaknessData.map((c) => (
                    <WeaknessBar 
                        key={c.category} 
                        label={c.category} 
                        pct={c.accuracy} 
                        color={c.accuracy < 70 ? "#ef4444" : c.accuracy < 85 ? "#f59e0b" : "#22c55e"} 
                    />
                ))
            )}
          </div>
          <div className="flex items-start gap-1.5 mt-4 bg-blue-50 rounded-xl px-3 py-2.5">
            <Info size={12} className="text-blue-400 mt-0.5 shrink-0" />
            <p className="text-[10px] text-primary leading-relaxed">
              {statsRes?.data?.success_rate ? `Overall student success rate is ${(statsRes.data.success_rate * 100).toFixed(1)}%. ` : ""}
              Admins are advised to prioritize content updates for categories below 70% accuracy.
            </p>
          </div>
        </div>
      </div>

      {/* ── Recent Cohort Performance ── */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-50">
          <h3 className="text-sm font-bold text-slate-800">Recent Cohort Performance</h3>
        </div>
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Table header */}
            <div className="grid grid-cols-[2.5fr_1fr_1fr_1.2fr_1.2fr_1.2fr] gap-3 px-5 py-2.5 border-b border-slate-50">
              {["Cohort Name", "Type", "Students", "Avg. Score", "Pass Rate", "Status"].map((h) => (
                <p key={h} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</p>
              ))}
            </div>
            <div className="divide-y divide-slate-50">
              {isRecentLoading ? (
                  <div className="p-10 text-center"><Loader2 className="animate-spin inline-block text-slate-200" /></div>
              ) : recentCohorts.length === 0 ? (
                  <div className="p-10 text-center text-xs text-slate-400">No recent cohort data available.</div>
              ) : (
                  recentCohorts.map((c) => (
                    <div key={c.cohort_name} className="grid grid-cols-[2.5fr_1fr_1fr_1.2fr_1.2fr_1.2fr] gap-3 items-center px-5 py-3.5 hover:bg-slate-50/60 transition-colors">
                      <span className="text-xs font-bold text-slate-800 truncate">{c.cohort_name}</span>
                      <span className={`text-xs font-semibold ${c.type === "RN" ? "text-primary" : "text-slate-500"}`}>{c.type}</span>
                      <span className="text-xs text-slate-600">{c.students}</span>
                      <span className="text-xs font-semibold text-slate-700">{c.avg_score}%</span>
                      <span className={`text-xs font-bold ${c.pass_rate >= 90 ? "text-emerald-600" : "text-amber-600"}`}>{c.pass_rate}%</span>
                      <StatusBadge status={c.status} />
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}