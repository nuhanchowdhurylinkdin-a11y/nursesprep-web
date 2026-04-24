"use client";

import { AlertTriangle, History } from "lucide-react";
import { SYSTEM_ALERTS, RECENT_ACTIVITY } from "@/lib/Admindata";
import { useSendBulkMutation, useSendToUserMutation } from "@/redux/features/api/admin/adminNotificationApi";


// ─── Severity Badge ───────────────────────────────────────────────────────────
function SeverityBadge({ severity }: { severity: string }) {
  const map: Record<string, string> = {
    CRITICAL: "bg-red-50 text-red-600 border-red-200",
    WARNING: "bg-amber-50 text-amber-600 border-amber-200",
    INFO: "bg-blue-50 text-primary border-blue-200",
  };
  return (
    <span
      className={`text-xs w-fit font-bold px-2.5 py-0.5 rounded-full border tracking-wider ${
        map[severity] ?? "bg-slate-100 text-slate-500"
      }`}
    >
      {severity}
    </span>
  );
}

// ─── Activity icon ────────────────────────────────────────────────────────────
function ActivityItem({ item }: { item: (typeof RECENT_ACTIVITY)[0] }) {
  return (
    <div className="flex items-start gap-3 py-3.5 border-b border-slate-50 last:border-0">
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0 ${item.iconBg}`}
      >
        {item.icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs md:text-sm text-slate-700 leading-snug">
          <span className="font-semibold text-slate-800">{item.title}</span>{" "}
          <span className="font-semibold text-primary">{item.highlight}</span>
        </p>
        <p className="text-xs md:text-sm text-slate-400 mt-0.5">
          {item.detail}
        </p>
      </div>
      <span className="text-xs text-slate-300 shrink-0 whitespace-nowrap pt-0.5">
        {item.time}
      </span>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function SystemOverviewPage() {
  const criticalCount = SYSTEM_ALERTS.filter(
    (a) => a.severity === "CRITICAL",
  ).length;
  const warningCount = SYSTEM_ALERTS.filter(
    (a) => a.severity === "WARNING",
  ).length;
  const activeIssues = criticalCount + warningCount;

  //  NEW: mutations
  const [sendToUser] = useSendToUserMutation();
  const [sendBulk] = useSendBulkMutation();

  //  NEW: handlers
  const handleSendToUser = async () => {
    try {
      await sendToUser({
        userId: "1e9827e2-45ad-451d-9910-10ebd9a0209b",
        title: "Admin Alert",
        body: "This is a test notification",
        data: {
          type: "promotion",
          planId: "xxx",
        },
      }).unwrap();

      console.log("Sent to single user");
    } catch (err) {
      console.error(err);
    }
  };

  const handleSendBulk = async () => {
    try {
      await sendBulk({
        title: "Bulk Offer",
        body: "50% discount for everyone!",
        data: {
          type: "promotion",
          planId: "xxx",
        },
      }).unwrap();

      console.log("Bulk sent");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-4 md:p-6 mx-auto flex flex-col gap-6">
      {/* ── Page Header ── */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
          System Overview
        </h1>
        <p className="text-sm md:text-base text-slate-400 mt-0.5">
          Real-time alerts and activity monitoring for Nurse Prep.
        </p>
      </div>

      {/*  NEW: Notification Actions */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-5 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <div>
          <h3 className="text-sm md:text-base font-bold text-slate-800">
            Send Notifications
          </h3>
          <p className="text-xs text-slate-400">
            Trigger push notifications to users
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleSendToUser}
            className="text-xs md:text-sm font-semibold px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Send to User
          </button>

          <button
            onClick={handleSendBulk}
            className="text-xs md:text-sm font-semibold px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition"
          >
            Send Bulk
          </button>
        </div>
      </div>

      {/* ── Two-column layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_660px] gap-5">
        {/* ── LEFT: Alerts + Status ── */}
        <div className="flex flex-col gap-4">
          {/* Header */}
          <div className="flex items-center justify-between py-4 border-b border-slate-50">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center">
                <AlertTriangle size={28} className="text-white fill-red-500 " />
              </div>
              <h2 className="text-sm md:text-base lg:text-lg font-bold text-slate-800">
                System Alerts
              </h2>
            </div>
            <span className="text-xs font-bold text-primary bg-[#0F49BD1A] border border-blue-100 px-2.5 py-1 rounded-md">
              {activeIssues} Active Issues
            </span>
          </div>

          {/* System Alerts card */}
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <div className="min-w-[600px]">
                <div className="grid grid-cols-[2fr_1fr_1.2fr_0.2fr] gap-3 px-5 py-2.5 border-b border-slate-50">
                  {["Alert Type", "Count", "Severity", "Action"].map((h) => (
                    <p
                      key={h}
                      className="text-xs md:text-xs font-bold text-slate-400 uppercase tracking-wider"
                    >
                      {h}
                    </p>
                  ))}
                </div>

                <div className="divide-y divide-slate-50">
                  {SYSTEM_ALERTS.map((alert) => (
                    <div
                      key={alert.type}
                      className="grid grid-cols-[2fr_1fr_1.2fr_0.3fr] gap-3 items-center px-5 py-4 hover:bg-slate-50/60 transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="text-xs md:text-sm font-semibold text-slate-800 truncate">
                          {alert.type}
                        </p>
                        <p className="text-xs md:text-xs text-slate-400 truncate">
                          {alert.description}
                        </p>
                      </div>
                      <span
                        className={`text-sm font-bold ${
                          alert.severity === "CRITICAL"
                            ? "bg-red-50 w-fit p-2 rounded-full text-red-600"
                            : "bg-amber-50 w-fit p-2 rounded-full text-amber-600"
                        }`}
                      >
                        {alert.count}
                      </span>

                      <SeverityBadge severity={alert.severity} />
                      <button
                        className={`text-xs font-semibold text-center ${alert.actionColor} hover:underline transition-colors`}
                      >
                        {alert.action}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Uptime + Pending */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Uptime Status
              </p>
              <p className="text-2xl font-bold text-slate-800">99.98%</p>
            </div>

            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Pending Approvals
              </p>
              <p className="text-2xl font-bold text-slate-800">12</p>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div>
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-50 ">
            <div className="flex items-center gap-2">
              <History size={20} className="fill-white text-primary" />
              <h2 className="text-sm md:text-lg font-bold text-slate-800">
                Recent Activity
              </h2>
            </div>
          </div>

          <div className="px-5 divide-y divide-slate-50 bg-white border border-slate-100 rounded-2xl shadow-sm mt-4">
            {RECENT_ACTIVITY.map((item, i) => (
              <ActivityItem key={i} item={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
