"use client";

import Link from "next/link";
import { Download, Eye, Clock, Award, AlertCircle, ChevronDown, Info } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { div } from "framer-motion/client";
import { GroupedBarChart } from "@/components/ui/charts/GroupedBarChart";
import { WeaknessBar } from "@/components/ui/charts/WeaknessBar";

// ─── Demo data ────────────────────────────────────────────────────────────────
const LPN_RN_DATA = [
  { month: "JAN", rn: 82, lpn: 74 },
  { month: "FEB", rn: 85, lpn: 76 },
  { month: "MAR", rn: 80, lpn: 72 },
  { month: "APR", rn: 88, lpn: 78 },
  { month: "MAY", rn: 86, lpn: 80 },
  { month: "JUN", rn: 90, lpn: 84 },
];

const CATEGORY_WEAKNESS = [
  { label: "Pharmacology", pct: 64, color: "#ef4444" },
  { label: "Cardiac Care", pct: 68, color: "#f59e0b" },
  { label: "Pediatrics", pct: 72, color: "#f59e0b" },
  { label: "Surgical Nursing", pct: 79, color: "#3b82f6" },
  { label: "Mental Health", pct: 92, color: "#22c55e" },
];

const COHORTS = [
  { name: "Summer 2023 RN Intensive", type: "RN", students: 124, avgScore: "89%", passRate: "94%", status: "Completed" },
  { name: "Standard LPN Bridge Q2", type: "LPN", students: 85, avgScore: "78%", passRate: "82%", status: "In Progress" },
  { name: "RN Fast Track Sept", type: "RN", students: 42, avgScore: "91%", passRate: "96%", status: "Completed" },
];


// ─── Page ─────────────────────────────────────────────────────────────────────
export default function StudentAnalyticsPage() {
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
          <button className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-200 px-3.5 py-2 rounded-xl hover:border-blue-300 transition-all">
            Last 6 Months <ChevronDown size={12} />
          </button>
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
        {[
          { icon: Clock, iconBg: "bg-blue-50", iconColor: "text-blue-600", label: "Avg. Time to Pass", value: "45 Days", change: "-2%", positive: false, sub: "v.s. previous 6 month period" },
          { icon: Award, iconBg: "bg-emerald-50", iconColor: "text-emerald-600", label: "Highest Scoring Topic", value: "92%", highlight: "Mental Health", sub: null, change: null },
          { icon: AlertCircle, iconBg: "bg-red-50", iconColor: "text-red-500", label: "Lowest Scoring Topic", value: "64%", highlight: "Pharmacology", highlightColor: "text-red-500", sub: null, change: null },
        ].map(({ icon: Icon, iconBg, iconColor, label, value, change, positive, sub, highlight, highlightColor }) => (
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
                  {positive ? "+" : ""}{change}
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
          <div className="flex items-start justify-between mb-3">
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
          <GroupedBarChart LPN_RN_DATA={LPN_RN_DATA} />
          <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-slate-50">
            <div>
              <p className="text-[10px] text-slate-400">RN Avg Score</p>
              <p className="text-xl font-bold text-blue-600">88.4%</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400">LPN Avg Score</p>
              <p className="text-xl font-bold text-slate-500">82.1%</p>
            </div>
          </div>
        </div>

        {/* Category Weakness */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm md:text-lg font-bold text-slate-800">Category Weakness Analysis</h3>
              <p className="text-xs md:text-sm text-slate-400">Identify categories with lowest student accuracy.</p>
            </div>
            <button className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors whitespace-nowrap">
              View All Topics
            </button>
          </div>
          <div className="flex space-y-4 flex-col gap-3">
            {CATEGORY_WEAKNESS.map((c) => <WeaknessBar key={c.label} {...c} />)}
          </div>
          <div className="flex items-start gap-1.5 mt-4 bg-blue-50 rounded-xl px-3 py-2.5">
            <Info size={12} className="text-blue-400 mt-0.5 shrink-0" />
            <p className="text-[10px] text-blue-600 leading-relaxed">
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
              {COHORTS.map((c) => (
                <div key={c.name} className="grid grid-cols-[2.5fr_1fr_1fr_1.2fr_1.2fr_1.2fr] gap-3 items-center px-5 py-3.5 hover:bg-slate-50/60 transition-colors">
                  <span className="text-xs font-bold text-slate-800 truncate">{c.name}</span>
                  <span className={`text-xs font-semibold ${c.type === "RN" ? "text-blue-600" : "text-slate-500"}`}>{c.type}</span>
                  <span className="text-xs text-slate-600">{c.students}</span>
                  <span className="text-xs font-semibold text-slate-700">{c.avgScore}</span>
                  <span className={`text-xs font-bold ${parseInt(c.passRate) >= 90 ? "text-emerald-600" : "text-amber-600"}`}>{c.passRate}</span>
                  <StatusBadge status={c.status} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}