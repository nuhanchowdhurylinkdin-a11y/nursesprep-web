"use client";

import Link from "next/link";
import { AlertTriangle, Clock, CheckCircle2, Activity } from "lucide-react";
import { SYSTEM_ALERTS, RECENT_ACTIVITY } from "@/lib/Admindata";

// ─── Severity Badge ───────────────────────────────────────────────────────────
function SeverityBadge({ severity }: { severity: string }) {
  const map: Record<string, string> = {
    CRITICAL: "bg-red-50 text-red-600 border-red-200",
    WARNING: "bg-amber-50 text-amber-600 border-amber-200",
    INFO: "bg-blue-50 text-blue-600 border-blue-200",
  };
  return (
    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border tracking-wider ${map[severity] ?? "bg-slate-100 text-slate-500"}`}>
      {severity}
    </span>
  );
}

// ─── Activity icon ────────────────────────────────────────────────────────────
function ActivityItem({ item }: { item: typeof RECENT_ACTIVITY[0] }) {
  return (
    <div className="flex items-start gap-3 py-3.5 border-b border-slate-50 last:border-0">
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0 ${item.iconBg}`}>
        {item.icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-slate-700 leading-snug">
          <span className="font-semibold text-slate-800">{item.title}</span>{" "}
          <span className="font-semibold text-blue-600">{item.highlight}</span>
        </p>
        <p className="text-[11px] text-slate-400 mt-0.5">{item.detail}</p>
      </div>
      <span className="text-[10px] text-slate-300 shrink-0 whitespace-nowrap pt-0.5">{item.time}</span>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function SystemOverviewPage() {
  const criticalCount = SYSTEM_ALERTS.filter((a) => a.severity === "CRITICAL").length;
  const warningCount = SYSTEM_ALERTS.filter((a) => a.severity === "WARNING").length;
  const activeIssues = criticalCount + warningCount;

  return (
    <div className=" mx-auto flex flex-col gap-6">

      {/* ── Page Header ── */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">System Overview</h1>
        <p className="text-sm text-slate-400 mt-0.5">Real-time alerts and activity monitoring for NursePrep Pro.</p>
      </div>

      {/* ── Two-column layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-5">

        {/* ── LEFT: Alerts + Status ── */}
        <div className="flex flex-col gap-4">

          {/* System Alerts card */}
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-50">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center">
                  <AlertTriangle size={14} className="text-red-500" />
                </div>
                <h2 className="text-sm font-bold text-slate-800">System Alerts</h2>
              </div>
              <span className="text-[11px] font-bold text-blue-600 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-full">
                {activeIssues} Active Issues
              </span>
            </div>

            <div className="overflow-x-auto">
              <div className="min-w-[600px]">
                {/* Table header */}
                <div className="grid grid-cols-[2fr_1fr_1.2fr_1.2fr] gap-3 px-5 py-2.5 border-b border-slate-50">
                  {["Alert Type", "Count", "Severity", "Action"].map((h) => (
                    <p key={h} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</p>
                  ))}
                </div>

                {/* Alert rows */}
                <div className="divide-y divide-slate-50">
                  {SYSTEM_ALERTS.map((alert) => (
                    <div key={alert.type} className="grid grid-cols-[2fr_1fr_1.2fr_1.2fr] gap-3 items-center px-5 py-4 hover:bg-slate-50/60 transition-colors">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-800 truncate">{alert.type}</p>
                        <p className="text-[10px] text-slate-400 truncate">{alert.description}</p>
                      </div>
                      <span className={`text-sm font-bold ${alert.severity === "CRITICAL" ? "text-red-600" : "text-amber-600"}`}>
                        {alert.count}
                      </span>
                      <SeverityBadge severity={alert.severity} />
                      <button className={`text-xs font-semibold text-left ${alert.actionColor} hover:underline transition-colors`}>
                        {alert.action}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Uptime + Pending row */}
          <div className="grid grid-cols-2 gap-4">
            {/* Uptime */}
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 size={14} className="text-emerald-500" />
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Uptime Status</p>
              </div>
              <p className="text-2xl font-bold text-slate-800">99.98%</p>
              <p className="text-[10px] text-emerald-500 font-semibold mt-0.5">+0.02%</p>
            </div>

            {/* Pending Approvals */}
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock size={14} className="text-amber-500" />
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Pending Approvals</p>
              </div>
              <p className="text-2xl font-bold text-slate-800">12</p>
              <p className="text-[10px] text-slate-400 mt-0.5">items/subscriptions</p>
            </div>
          </div>
        </div>

        {/* ── RIGHT: Recent Activity Feed ── */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden h-fit">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-50">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
                <Activity size={14} className="text-blue-600" />
              </div>
              <h2 className="text-sm font-bold text-slate-800">Recent Activity</h2>
            </div>
            <Link href="#" className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors">
              View All Feed
            </Link>
          </div>

          <div className="px-5 divide-y divide-slate-50">
            {RECENT_ACTIVITY.map((item, i) => (
              <ActivityItem key={i} item={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}