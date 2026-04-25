"use client";

import { AlertTriangle, History } from "lucide-react";
import { SYSTEM_ALERTS, RECENT_ACTIVITY } from "@/lib/Admindata";
import { useSendBulkMutation, useSendToUserMutation } from "@/redux/features/api/admin/adminNotificationApi";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import type { NotificationType } from "@/types/notification.types";
import { useGetAdminUsersQuery } from "@/redux/features/api/admin/adminUserManageApi";
import type { AdminUserListItem } from "@/types/admin-user";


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
  const [sendToUser, { isLoading: isSendingToUser }] = useSendToUserMutation();
  const [sendBulk, { isLoading: isSendingBulk }] = useSendBulkMutation();

  const notificationTypeOptions = useMemo<NotificationType[]>(() => {
    return [
      "promotion",
      "trial_ending",
      "payment_success",
      "payment_failed",
      "refund_processed",
      "new_user",
      null,
    ];
  }, []);

  const [mode, setMode] = useState<"single" | "bulk">("single");
  const [userId, setUserId] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [type, setType] = useState<NotificationType>("promotion");
  const [planId, setPlanId] = useState("");

  const [userSearch, setUserSearch] = useState("");
  const [userPage, setUserPage] = useState(1);
  const userLimit = 50;
  const [users, setUsers] = useState<AdminUserListItem[]>([]);

  const userQueryArgs = useMemo(() => {
    return {
      page: userPage,
      limit: userLimit,
      search: userSearch.trim() ? userSearch.trim() : undefined,
    };
  }, [userPage, userLimit, userSearch]);

  const { data: adminUsersRes, isFetching: isFetchingUsers } =
    useGetAdminUsersQuery(userQueryArgs, { skip: mode !== "single" });

  const adminUsersPage = adminUsersRes?.data;
  const fetchedUsers = adminUsersPage?.data ?? [];
  const hasMoreUsers =
    (adminUsersPage?.current_page ?? 1) < (adminUsersPage?.total_pages ?? 1);

  useEffect(() => {
    if (mode !== "single") return;

    setUsers((prev) => {
      if (userPage === 1) return fetchedUsers;

      const existing = new Set(prev.map((u) => u.id));
      const next = [...prev];
      for (const u of fetchedUsers) {
        if (!existing.has(u.id)) next.push(u);
      }
      return next;
    });
  }, [mode, userPage, fetchedUsers]);

  useEffect(() => {
    if (mode !== "single") {
      setUserId("");
      return;
    }

    // When searching, reset pagination so dropdown reflects the search result set.
    setUserId("");
    if (userPage !== 1) setUserPage(1);
  }, [mode, userSearch]);

  //  NEW: handlers
  const handleSendToUser = async () => {
    try {
      const trimmedUserId = userId.trim();
      if (!trimmedUserId) {
        toast.error("User ID is required");
        return;
      }
      if (!title.trim() || !body.trim()) {
        toast.error("Title and body are required");
        return;
      }

      const res = await sendToUser({
        userId: trimmedUserId,
        title: title.trim(),
        body: body.trim(),
        data: {
          type,
          ...(planId.trim() ? { planId: planId.trim() } : {}),
          userId: trimmedUserId,
        },
      }).unwrap();

      toast.success(res?.message || "Notification sent");
    } catch (err) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const message = (err as any)?.data?.message || "Failed to send notification";
      toast.error(message);
    }
  };

  const handleSendBulk = async () => {
    try {
      if (!title.trim() || !body.trim()) {
        toast.error("Title and body are required");
        return;
      }

      const res = await sendBulk({
        title: title.trim(),
        body: body.trim(),
        data: {
          type,
          ...(planId.trim() ? { planId: planId.trim() } : {}),
        },
      }).unwrap();

      const meta = res?.data;
      const summary =
        meta && typeof meta === "object"
          ? `Notified ${meta.notified}/${meta.totalUsers} (skipped ${meta.skipped})`
          : "Bulk notification sent";
      toast.success(res?.message || summary);
    } catch (err) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const message = (err as any)?.data?.message || "Failed to send bulk notification";
      toast.error(message);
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

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 w-full md:max-w-[820px]">
          <div className="md:col-span-1">
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Mode
            </label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as "single" | "bulk")}
              className="w-full h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-blue-200"
            >
              <option value="single">Single user</option>
              <option value="bulk">All users</option>
            </select>
          </div>

          {mode === "single" && (
            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                User
              </label>
              <div className="flex flex-col gap-2">
                <input
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="Search users (name/email)"
                  className="w-full h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-blue-200"
                />

                <div className="flex gap-2">
                  <select
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    className="w-full h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-blue-200"
                  >
                    <option value="" disabled>
                      {isFetchingUsers && users.length === 0
                        ? "Loading users..."
                        : users.length === 0
                          ? "No users found"
                          : "Select a user"}
                    </option>
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.fullName} ({u.email})
                      </option>
                    ))}
                  </select>

                  {hasMoreUsers && (
                    <button
                      type="button"
                      onClick={() => setUserPage((p) => p + 1)}
                      disabled={isFetchingUsers}
                      className="h-10 px-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isFetchingUsers ? "Loading..." : "More"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="md:col-span-2">
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Type
            </label>
            <select
              value={type === null ? "null" : type}
              onChange={(e) => {
                const v = e.target.value;
                setType(v === "null" ? null : (v as NotificationType));
              }}
              className="w-full h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-blue-200"
            >
              {notificationTypeOptions.map((t) => (
                <option key={String(t)} value={t === null ? "null" : t}>
                  {t ?? "general"}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Plan ID (optional)
            </label>
            <input
              value={planId}
              onChange={(e) => setPlanId(e.target.value)}
              placeholder="e.g. plan_123"
              className="w-full h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div className="md:col-span-3">
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Title
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Notification title"
              className="w-full h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div className="md:col-span-5">
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Body
            </label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Notification message"
              className="w-full min-h-[80px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div className="md:col-span-5 flex gap-3 justify-end">
            {mode === "single" ? (
              <button
                disabled={isSendingToUser}
                onClick={handleSendToUser}
                className="text-xs md:text-sm font-semibold px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSendingToUser ? "Sending..." : "Send to User"}
              </button>
            ) : (
              <button
                disabled={isSendingBulk}
                onClick={handleSendBulk}
                className="text-xs md:text-sm font-semibold px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSendingBulk ? "Sending..." : "Send Bulk"}
              </button>
            )}
          </div>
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
