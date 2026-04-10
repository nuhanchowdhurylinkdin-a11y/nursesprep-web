"use client";


import { useState } from "react";
import {  MoreVertical, TrendingUp, AlertTriangle, Loader2 } from "lucide-react";
import BillingLayout from "@/components/layout/BillingLayout";
import { useGetDashboardMetricsQuery, useGetMonthlyBreakdownQuery } from "@/redux/features/api/admin/adminSubscriptonApi";
import RevenueTrendChart from "@/components/ui/charts/RevenueTrendChart";
import Donut from "@/components/ui/charts/Donut";

export default function RevenueOverviewPage() {
  const { data: metricsData, isLoading: metricsLoading } = useGetDashboardMetricsQuery();
  const { data: breakdownData, isLoading: breakdownLoading } = useGetMonthlyBreakdownQuery();
  const [activeTrend, setActiveTrend] = useState<"annual" | "monthly">("annual");

  if (metricsLoading || breakdownLoading) {
    return (
      <BillingLayout activeTab="Revenue Overview">
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </BillingLayout>
    );
  }

  const metrics = metricsData?.data;
  const breakdown = breakdownData?.data || [];

  const stats = [
    { label: "TOTAL MRR", value: `$${metrics?.total_mrr.value.toLocaleString()}`, change: `${metrics?.total_mrr.change}%`, positive: (metrics?.total_mrr.change ?? 0) >= 0 },
    { label: "ACTIVE SUBSCRIBERS", value: metrics?.active_subscribers.value.toLocaleString(), change: `${metrics?.active_subscribers.change}%`, positive: (metrics?.active_subscribers.change ?? 0) >= 0 },
    { label: "ANNUAL RUN RATE", value: `$${metrics?.annual_run_rate.value.toLocaleString()}`, change: `${metrics?.annual_run_rate.change}%`, positive: (metrics?.annual_run_rate.change ?? 0) >= 0 },
    { label: "AVG. REVENUE PER USER", value: `$${metrics?.avg_revenue_per_user.value.toFixed(2)}`, change: `${metrics?.avg_revenue_per_user.change}%`, positive: (metrics?.avg_revenue_per_user.change ?? 0) >= 0 },
  ];

  const showAnnual = activeTrend === "annual" ;
  const showMonthly = activeTrend === "monthly";

  return (
    <BillingLayout activeTab="Revenue Overview">
      <div className="flex flex-col gap-6 px-4 py-6 md:px-12 lg:px-28">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Revenue &amp; Growth Reports</h1>
            <p className="text-sm text-slate-400 mt-0.5">Detailed insights into subscription trends and financial health for NursePrep Pro.</p>
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(({ label, value, change, positive }) => (
            <div key={label} className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-slate-800">{value}</span>
                <span className={`text-sm md:text-md font-semibold ${positive ? "text-emerald-500" : "text-red-500"}`}>{positive ? "+" : ""}{change}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Revenue Trends chart */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 pt-4 pb-3">
          <div className="flex items-center justify-between mb-2 flex-wrap gap-4">
            <div>
              <h2 className="text-md md:text-lg font-bold text-slate-800">Revenue Trends</h2>
              <p className="text-sm md:text-md text-slate-400">Monthly vs. Annual subscription growth comparison</p>
            </div>
            
            {/* Toggle Options */}
            <div className="flex p-1 bg-slate-50 border border-slate-100 rounded-xl">
              {[
               
                { id: "annual", label: "Annual" },
                { id: "monthly", label: "Monthly" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setActiveTrend(opt.id as any)}
                  className={`px-4 py-1.5 cursor-pointer text-xs font-bold rounded-lg transition-all ${
                    activeTrend === opt.id
                      ? "bg-white text-primary shadow-sm"
                      : "text-slate-400 hover:text-slate-600"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          
          {/* Legend indicator */}
          <div className="flex items-center gap-6 mb-4">
            <div className={`flex items-center gap-2 transition-opacity ${showAnnual ? "opacity-100" : "opacity-30"}`}>
              <span className="w-3 h-3 rounded-full bg-blue-600" />
              <span className="text-xs font-bold text-slate-600">Annual Revenue</span>
            </div>
            <div className={`flex items-center gap-2 transition-opacity ${showMonthly ? "opacity-100" : "opacity-30"}`}>
              <span className="w-3 h-3 rounded-full bg-slate-400 border-2 border-slate-200" />
              <span className="text-xs font-bold text-slate-600">Monthly Revenue</span>
            </div>
          </div>

          {metrics?.revenue_trends && (
            <RevenueTrendChart 
              data={metrics.revenue_trends} 
              showAnnual={showAnnual} 
              showMonthly={showMonthly} 
            />
          )}
        </div>

        {/* Conversion + Churn */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4 flex items-center gap-5">
            <div className="flex-1 min-w-0">
              <h3 className="text-md font-bold text-slate-800 mb-1">Trial to Paid Conversion</h3>
              <p className="text-sm md:text-md text-slate-400 leading-relaxed mb-3 max-w-xs">Percentage of free-tier medical students upgrading to pro within 14 days.</p>
              <div className={`flex items-center gap-1.5 text-sm md:text-md font-semibold ${(metrics?.trial_to_paid_conversion.change ?? 0) >= 0 ? "text-emerald-500" : "text-red-500"}`}>
                <TrendingUp size={12} className={(metrics?.trial_to_paid_conversion.change ?? 0) < 0 ? "rotate-180" : ""} /> {(metrics?.trial_to_paid_conversion.change ?? 0) >= 0 ? "+" : ""}{metrics?.trial_to_paid_conversion.change}% vs last month
              </div>
            </div>
            <Donut pct={metrics?.trial_to_paid_conversion.value ?? 0} color="#2563eb" />
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4 flex items-center gap-5">
            <div className="flex-1 min-w-0">
              <h3 className="text-md font-bold text-slate-800 mb-1">Monthly Churn Rate</h3>
              <p className="text-sm md:text-md text-slate-400 leading-relaxed mb-3 max-w-xs">Account cancellations relative to total active subscribers per month.</p>
              <div className={`flex items-center gap-1.5 text-sm md:text-md font-semibold ${(metrics?.monthly_churn_rate.change ?? 0) > 0 ? "text-red-500" : "text-emerald-500"}`}>
                <AlertTriangle size={12} /> {(metrics?.monthly_churn_rate.change ?? 0) > 0 ? "High priority alert" : "Normal"}
              </div>
            </div>
            <Donut pct={metrics?.monthly_churn_rate.value ?? 0} color="#2563eb" />
          </div>
        </div>

        {/* Monthly Breakdown table */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <h2 className="text-sm font-bold text-slate-800">Monthly Breakdown</h2>
            <button className="text-xs font-semibold text-primary hover:text-blue-700 transition-colors">View Full History</button>
          </div>
          <div className="overflow-x-auto">
            <div className="min-w-xl">
              <div className="grid grid-cols-[2fr_1fr_1fr_1.5fr_auto] gap-3 px-5 py-2.5 border-b border-slate-50">
                {["Month", "New Subs", "Renewals", "Cancellations", "Net Revenue"].map((h) => (
                  <p key={h} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</p>
                ))}
              </div>
              <div className="divide-y divide-slate-50">
                {breakdown.map((row) => (
                  <div key={row.month} className="grid grid-cols-[2fr_1fr_1fr_1.5fr_auto] gap-3 items-center px-5 py-3.5 hover:bg-slate-50/60 transition-colors">
                    <span className="text-xs font-semibold text-slate-800">{row.month}</span>
                    <span className="text-xs font-bold text-emerald-500">{row.new_subs}</span>
                    <span className="text-xs text-slate-600">{row.renewals}</span>
                    <span className="text-xs font-semibold text-red-500">{row.cancellations}</span>
                    <span className="text-xs font-bold text-slate-800">${row.net_revenue.toLocaleString()}</span>
                    {/* <button className="text-slate-400 hover:text-slate-600 transition-colors">
                      <MoreVertical size={14} />
                    </button> */}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </BillingLayout>
  );
}