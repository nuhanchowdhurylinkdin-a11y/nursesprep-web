"use client";

import { useState } from "react";
import { ChevronDown, Loader2 } from "lucide-react";
import RecentUsers from "./dashboard/RecentUsers";
import TotalUsersCard from "./dashboard/stats/TotalUsersCard";
import ActiveSubscriptionsCard from "./dashboard/stats/ActiveSubscriptionsCard";
import FreeTrialCard from "./dashboard/stats/FreeTrialCard";
import RevenueCard from "./dashboard/stats/RevenueCard";
import OverallPassCard from "./dashboard/stats/OverallPassCard";
import MiniSparkline from "../ui/charts/MiniSparkline";
import { RevenueChart } from "../ui/charts/RevenueChart";
import { useGetExamUsageQuery, useGetUserGrowthQuery, useGetRevenueOverTimeQuery } from "@/redux/features/api/admin/adminDashboardApi";

const REVENUE_FILTERS = [
  { label: "Today", value: "today" },
  { label: "Last 7 Days", value: "1week" },
  { label: "Last 15 Days", value: "15days" },
  { label: "Last 30 Days", value: "1month" },
  { label: "Last 6 Months", value: "6months" },
  { label: "Last Year", value: "1year" },
  { label: "All Time", value: "all" },
];

export default function AdminAnalyticsPage() {
  const [revenueRange, setRevenueRange] = useState("6months");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const { data: growthData, isLoading: isGrowthLoading } = useGetUserGrowthQuery();
  const { data: usageData, isLoading: isUsageLoading } = useGetExamUsageQuery();
  const { data: revenueData, isLoading: isRevenueLoading } = useGetRevenueOverTimeQuery({ range: revenueRange });

  const userGrowthValues = growthData?.data?.map((d) => d.count) || [0, 0, 0, 0];
  const examUsageValues = usageData?.data?.map((d) => d.count) || [0, 0, 0, 0];

  const currentFilterLabel = REVENUE_FILTERS.find(f => f.value === revenueRange)?.label || "Last 6 Months";

  return (
    <div className=" mx-auto flex flex-col gap-6">

      {/* ── Stat Cards Row ── */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
        <TotalUsersCard />
        <ActiveSubscriptionsCard />
        <FreeTrialCard />
        <RevenueCard />
        <OverallPassCard />
      </div>

      {/* ── Charts Row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_680px] gap-4">
        {/* Revenue Chart */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 pt-4 pb-3">
          <div className="flex flex-wrap space-y-2 items-start justify-between mb-1">
            <div>
              <h2 className="text-md md:text-lg font-bold text-slate-800">Revenue Over Time</h2>
              <p className="text-sm text-slate-400">Monthly income summary for the selected period</p>
            </div>
            
            <div className="relative">
              <button 
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 bg-white border border-slate-200 px-3 py-1.5 rounded-xl hover:border-blue-300 transition-all"
              >
                {currentFilterLabel}
                <ChevronDown size={12} className={`transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isFilterOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white border border-slate-100 rounded-2xl shadow-xl z-20 overflow-hidden py-1">
                  {REVENUE_FILTERS.map((f) => (
                    <button
                      key={f.value}
                      onClick={() => {
                        setRevenueRange(f.value);
                        setIsFilterOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-xs font-medium hover:bg-blue-50 transition-colors
                        ${revenueRange === f.value ? 'text-blue-600 bg-blue-50/50' : 'text-slate-600 hover:text-blue-500'}
                      `}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <RevenueChart data={revenueData?.data || []} isLoading={isRevenueLoading} />
        </div>

        {/* Mini charts stack */}
        <div className="flex flex-col gap-3">
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-3 flex-1 min-h-[140px]">
            <h3 className="text-md  md:text-lg font-bold text-slate-700 mb-0.5">New User Growth</h3>
            <p className="text-sm text-slate-400 mb-2">Weekly acquisition rates</p>
            {isGrowthLoading ? (
              <div className="h-20 flex items-center justify-center">
                <Loader2 className="animate-spin text-blue-600" size={20} />
              </div>
            ) : (
              <MiniSparkline data={userGrowthValues} color="#2563eb" />
            )}
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-3 flex-1 min-h-[140px]">
            <h3 className="text-md md:text-lg font-bold text-slate-700 mb-0.5">Exam Usage</h3>
            <p className="text-sm text-slate-400 mb-2">Tests completed this month</p>
            {isUsageLoading ? (
              <div className="h-20 flex items-center justify-center">
                <Loader2 className="animate-spin text-blue-600" size={20} />
              </div>
            ) : (
              <MiniSparkline data={examUsageValues} color="#2563eb" />
            )}
          </div>
        </div>
      </div>

      {/* ── Recent Active Users Table ── */}
      <RecentUsers />

      {/* Footer */}
      <p className="text-center text-[11px] text-slate-300 pb-2">
        © 2024 NursePrep Pro Medical SaaS · Admin Console v2.4.5
      </p>
    </div>
  );
}