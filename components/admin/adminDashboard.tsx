"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import {
  ADMIN_STATS, REVENUE_DATA, NEW_USER_GROWTH,
  EXAM_USAGE, RECENT_USERS,
} from "@/lib/Admindata";
import { StatusBadge } from "../ui/StatusBadge";
import { StatCard } from "../ui/StatCard";


// ─── Revenue SVG Line Chart ───────────────────────────────────────────────────
function RevenueChart() {
  const W = 500;
  const H = 160;
  const vals = REVENUE_DATA.map((d) => d.value);
  const max = Math.max(...vals);
  const min = Math.min(...vals) - 10;
  const range = max - min;

  const pts = vals.map((v, i) => ({
    x: (i / (vals.length - 1)) * W,
    y: H - ((v - min) / range) * (H - 20) - 10,
  }));

  const linePts = pts.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPts = [`0,${H}`, ...pts.map((p) => `${p.x},${p.y}`), `${W},${H}`].join(" ");

  const xLabels = REVENUE_DATA
    .map((d, i) => ({ label: d.label, x: pts[i].x }))
    .filter((d) => d.label !== "");

  const yLines = [25, 50, 75, 100];

  return (
    <svg viewBox={`0 -10 ${W + 10} ${H + 40}`} className="w-full" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="revGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#2563eb" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
        </linearGradient>
      </defs>
      {yLines.map((y) => (
        <line key={y} x1="0" y1={H - ((y) / 100) * (H - 20) - 10} x2={W} y2={H - ((y) / 100) * (H - 20) - 10}
          stroke="#f1f5f9" strokeWidth="1" />
      ))}
      <polygon points={areaPts} fill="url(#revGrad)" />
      <polyline points={linePts} fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#2563eb" stroke="white" strokeWidth="2" />
      ))}
      {xLabels.map(({ label, x }) => (
        <text key={label} x={x} y={H + 30} textAnchor="middle" fontSize="10" fill="#94a3b8">{label}</text>
      ))}
    </svg>
  );
}

// ─── Mini Sparkline ───────────────────────────────────────────────────────────
function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  const W = 200;
  const H = 60;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => ({
    x: (i / (data.length - 1)) * W,
    y: H - ((v - min) / range) * (H - 10) - 5,
  }));
  const linePts = pts.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPts = [`0,${H}`, ...pts.map((p) => `${p.x},${p.y}`), `${W},${H}`].join(" ");
  const weeks = ["W1", "W2", "W3", "W4"];

  return (
    <svg viewBox={`0 0 ${W} ${H + 20}`} className="w-full h-16" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`sg-${color}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.15" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={areaPts} fill={`url(#sg-${color})`} />
      <polyline points={linePts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {weeks.map((w, i) => (
        <text key={w} x={(i / 3) * W} y={H + 16} textAnchor="middle" fontSize="9" fill="#cbd5e1">{w}</text>
      ))}
    </svg>
  );
}


// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AdminAnalyticsPage() {
  const [revenueRange, setRevenueRange] = useState("Last 6 Months");

  return (
    <div className=" mx-auto flex flex-col gap-6">

      {/* ── Stat Cards Row ── */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
        {ADMIN_STATS.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* ── Charts Row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-4">

        {/* Revenue Chart */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 pt-4 pb-3">
          <div className="flex items-start justify-between mb-1">
            <div>
              <h2 className="text-sm font-bold text-slate-800">Revenue Over Time</h2>
              <p className="text-[11px] text-slate-400">Monthly income summary for the last 6 months</p>
            </div>
            <button className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 bg-white border border-slate-200 px-3 py-1.5 rounded-xl hover:border-blue-300 transition-all">
              {revenueRange}
              <ChevronDown size={12} />
            </button>
          </div>
          <RevenueChart />
        </div>

        {/* Mini charts stack */}
        <div className="flex flex-col gap-3">
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-3 flex-1">
            <h3 className="text-xs font-bold text-slate-700 mb-0.5">New User Growth</h3>
            <p className="text-[10px] text-slate-400 mb-2">Weekly acquisition rates</p>
            <MiniSparkline data={NEW_USER_GROWTH} color="#2563eb" />
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-3 flex-1">
            <h3 className="text-xs font-bold text-slate-700 mb-0.5">Exam Usage</h3>
            <p className="text-[10px] text-slate-400 mb-2">Tests completed this month</p>
            <MiniSparkline data={EXAM_USAGE} color="#2563eb" />
          </div>
        </div>
      </div>

      {/* ── Recent Active Users Table ── */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-50">
          <h2 className="text-sm font-bold text-slate-800">Recent Active Users</h2>
          <Link href="/admin/users" className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors">
            View All Users
          </Link>
        </div>

        {/* Table header */}
        <div className="grid grid-cols-[2fr_2fr_1fr_1.2fr_1fr] gap-4 px-5 py-2.5 border-b border-slate-50">
          {["User Name", "Email", "Status", "Last Active", "Pass Rate"].map((h) => (
            <p key={h} className="text-[10px] font-bold text-blue-500 uppercase tracking-wider">{h}</p>
          ))}
        </div>

        {/* Rows */}
        <div className="divide-y divide-slate-50">
          {RECENT_USERS.map((u) => (
            <div key={u.email} className="grid grid-cols-[2fr_2fr_1fr_1.2fr_1fr] gap-4 items-center px-5 py-3.5 hover:bg-slate-50/60 transition-colors">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${u.avatarBg} ${u.avatarText}`}>
                  {u.avatar}
                </div>
                <span className="text-xs font-semibold text-slate-700 truncate">{u.name}</span>
              </div>
              <span className="text-xs text-slate-400 truncate">{u.email}</span>
              <StatusBadge status={u.status} />
              <span className="text-xs text-slate-400">{u.lastActive}</span>
              <span className="text-xs font-bold text-slate-800">{u.passRate}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <p className="text-center text-[11px] text-slate-300 pb-2">
        © 2024 NursePrep Pro Medical SaaS · Admin Console v2.4.5
      </p>
    </div>
  );
}