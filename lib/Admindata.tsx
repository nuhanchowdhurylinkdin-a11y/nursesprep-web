// ─── Analytics Page Data ──────────────────────────────────────────────────────

import { Award, ClipboardCheck, UserPlus } from "lucide-react";

export const ADMIN_STATS = [
  {
    label: "Total Users",
    value: "12,450",
    change: "+6.2% from last month",
    positive: true,
    icon: "👥",
    iconBg: "bg-blue-50",
  },
  {
    label: "Active Subscriptions",
    value: "8,920",
    change: "+3.1% from last month",
    positive: true,
    icon: "💳",
    iconBg: "bg-indigo-50",
  },
  {
    label: "Monthly Revenue",
    value: "$142.5k",
    change: "+12% from last month",
    positive: true,
    icon: "💰",
    iconBg: "bg-emerald-50",
  },
  {
    label: "Trial Users",
    value: "1,240",
    change: "Stable compared to last month",
    positive: null,
    icon: "🔬",
    iconBg: "bg-amber-50",
  },
  {
    label: "Overall Pass Rate",
    value: "94%",
    change: null,
    positive: true,
    icon: "🎓",
    iconBg: "bg-blue-50",
    isProgress: true,
    progress: 94,
  },
];

// Revenue over time (Jan–Jun)
export const REVENUE_DATA = [
  { label: "JAN", value: 48 },
  { label: "", value: 52 },
  { label: "FEB", value: 58 },
  { label: "", value: 62 },
  { label: "MAR", value: 75 },
  { label: "", value: 80 },
  { label: "APR", value: 88 },
  { label: "", value: 95 },
  { label: "MAY", value: 105 },
  { label: "", value: 118 },
  { label: "JUN", value: 130 },
];

// Mini sparklines (W1–W4)
export const NEW_USER_GROWTH = [20, 35, 28, 50, 42, 60, 55, 72];
export const EXAM_USAGE = [30, 45, 38, 55, 48, 40, 58, 65];

export const RECENT_USERS = [
  {
    name: "Sarah Jenkins",
    email: "s.jenkins@university.edu",
    status: "Active",
    lastActive: "2 mins ago",
    passRate: "98%",
    avatar: "SJ",
    avatarBg: "bg-blue-100",
    avatarText: "text-blue-700",
  },
  {
    name: "Michael Thorne",
    email: "mthorne@hospital.org",
    status: "Trialing",
    lastActive: "1 hour ago",
    passRate: "82%",
    avatar: "MT",
    avatarBg: "bg-amber-100",
    avatarText: "text-amber-700",
  },
  {
    name: "Elena Rodriguez",
    email: "elena.rod@nurseprep.io",
    status: "Active",
    lastActive: "4 hours ago",
    passRate: "91%",
    avatar: "ER",
    avatarBg: "bg-emerald-100",
    avatarText: "text-emerald-700",
  },
];

// ─── System Overview Data ─────────────────────────────────────────────────────

export const SYSTEM_ALERTS = [
  {
    type: "Failed Payments",
    description: "Payment gateway timeout errors",
    count: 14,
    severity: "CRITICAL",
    action: "View Details",
    actionColor: "text-red-600",
    severityColor: "text-red-600 bg-red-50 border-red-200",
  },
  {
    type: "Reported Question Issues",
    description: "User feedback on exam accuracy",
    count: 5,
    severity: "WARNING",
    action: "Review",
    actionColor: "text-primary",
    severityColor: "text-amber-600 bg-amber-50 border-amber-200",
  },
  {
    type: "Missing Content Rationales",
    description: "QBank items without explanations",
    count: 2,
    severity: "WARNING",
    action: "Edit",
    actionColor: "text-primary",
    severityColor: "text-amber-600 bg-amber-50 border-amber-200",
  },
];

export const RECENT_ACTIVITY = [
  {
    type: "subscription",
    icon: <Award  className="text-primary fill-white bg-[#0F49BD1A] p-2 rounded-full w-10 h-10" />,
    iconBg: "bg-blue-50",
    title: "New Premium Subscription:",
    highlight: "Jane Doe",
    detail: "Transaction #TXN-3402 successfully processed.",
    time: "2m ago",
  },
  {
    type: "user",
    icon: <UserPlus className="text-[#16A34A] fill-[#16A34A] bg-[#DCFCE7] p-2 rounded-full w-10 h-10" />,
    iconBg: "bg-emerald-50",
    title: "User Registered:",
    highlight: "Sarah Smith",
    detail: "New account created via mobile app.",
    time: "15m ago",
  },
  {
    type: "exam",
    icon: <ClipboardCheck className="text-white fill-[#475569] bg-[#F1F5F9] p-2 rounded-full w-10 h-10" />,
    iconBg: "bg-indigo-50",
    title: "Exam Completed:",
    highlight: "Mock Test #12 by User #4502",
    detail: "Score: 84% (Pass). Duration: 48 minutes.",
    time: "1h ago",
  },
  {
    type: "content",
    icon: "📝",
    iconBg: "bg-amber-50",
    title: "Content Update:",
    highlight: "Pharmacology Section",
    detail: "Admin David K. modified 4 questions.",
    time: "3h ago",
  },
];