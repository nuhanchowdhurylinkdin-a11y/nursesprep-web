"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  Eye,
  Mail,
  Calendar,
  CreditCard,
  Smartphone,
  Monitor,
  X,
  Loader2,
  FileText,
  CheckCircle2,
  XCircle,
  Clock,
  HelpCircle,
} from "lucide-react";
import {
  useGetAdminUserProfileQuery,
  useGetAdminUserExamHistoryQuery,
  useDisableUserAccountMutation,
  useRestoreUserAccountMutation,
  useAdminChangePasswordMutation,
} from "@/redux/features/api/admin/adminUserManageApi";
import toast from "react-hot-toast";
import type { AdminUserExamHistoryItem } from "@/types/admin-user";

// ── Avatar ──────────────────────────────────────────────────────────────────
function ProfileAvatar({
  name,
  url,
  size = 80,
}: {
  name: string;
  url?: string | null;
  size?: number;
}) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  if (url) {
    return (
      <div
        className="rounded-full overflow-hidden shrink-0 border-3 border-white shadow-md"
        style={{ width: size, height: size }}
      >
        <Image
          src={url}
          alt={name}
          width={size}
          height={size}
          className="object-cover w-full h-full"
        />
      </div>
    );
  }

  return (
    <div
      className="rounded-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center shrink-0 border-3 border-white shadow-md"
      style={{ width: size, height: size }}
    >
      <span className="text-xl font-bold text-slate-500">{initials}</span>
    </div>
  );
}

// ── Subscription Status Badge ───────────────────────────────────────────────
function SubscriptionStatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Premium: "bg-emerald-50 text-emerald-700 border-emerald-200",
    "Active Premium": "bg-emerald-50 text-emerald-700 border-emerald-200",
    Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Trial: "bg-amber-50 text-amber-700 border-amber-200",
    Expired: "bg-red-50 text-red-600 border-red-200",
    Inactive: "bg-slate-100 text-slate-500 border-slate-200",
  };

  return (
    <span
      className={`inline-flex text-xs font-semibold px-3 py-1 rounded-full border ${
        map[status] ?? map["Inactive"]
      }`}
    >
      {status}
    </span>
  );
}

// ── Exam Result Badge ───────────────────────────────────────────────────────
function ResultBadge({ result }: { result: string }) {
  const map: Record<string, string> = {
    Pass: "bg-emerald-50 text-emerald-600",
    Fail: "bg-red-50 text-red-500",
    "In Progress": "bg-amber-50 text-amber-600",
  };

  return (
    <span
      className={`inline-flex text-xs font-semibold px-3 py-1 rounded-full ${
        map[result] ?? "bg-slate-100 text-slate-500"
      }`}
    >
      {result}
    </span>
  );
}

// ── Confirmation Modal ──────────────────────────────────────────────────────
function ConfirmModal({
  isOpen,
  title,
  description,
  confirmLabel,
  confirmVariant = "danger",
  isLoading,
  onConfirm,
  onCancel,
}: {
  isOpen: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  confirmVariant?: "danger" | "primary";
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onCancel}
      />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md p-6">
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 p-1 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
        >
          <X size={18} className="text-slate-400" />
        </button>

        <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-sm text-slate-500 mb-6">{description}</p>

        <div className="flex items-center gap-3 justify-end">
          <button
            onClick={onCancel}
            disabled={isLoading}
            className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all cursor-pointer disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className={`px-5 py-2.5 text-sm font-semibold text-white rounded-xl transition-all cursor-pointer disabled:opacity-50 flex items-center gap-2 ${
              confirmVariant === "danger"
                ? "bg-red-500 hover:bg-red-600"
                : "bg-primary hover:bg-primary/90"
            }`}
          >
            {isLoading && <Loader2 size={14} className="animate-spin" />}
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Reset Password Modal ────────────────────────────────────────────────────
function ResetPasswordModal({
  isOpen,
  email: initialEmail,
  isLoading,
  onConfirm,
  onCancel,
}: {
  isOpen: boolean;
  email: string;
  isLoading: boolean;
  onConfirm: (data: any) => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState({
    email: initialEmail,
    current_password: "",
    new_password: "",
    confirm_password: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.new_password !== formData.confirm_password) {
      toast.error("Passwords do not match");
      return;
    }
    onConfirm(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <h3 className="text-lg font-bold text-slate-900">Reset Password</h3>
          <button onClick={onCancel} className="p-1.5 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer">
            <X size={18} className="text-slate-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Email Address</label>
            <input 
              type="email" 
              value={formData.email} 
              disabled 
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Current Password</label>
            <input 
              type="password" 
              required
              placeholder="Enter current password"
              value={formData.current_password}
              onChange={(e) => setFormData({...formData, current_password: e.target.value})}
              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">New Password</label>
            <input 
              type="password" 
              required
              placeholder="Enter new password"
              value={formData.new_password}
              onChange={(e) => setFormData({...formData, new_password: e.target.value})}
              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Confirm New Password</label>
            <input 
              type="password" 
              required
              placeholder="Confirm new password"
              value={formData.confirm_password}
              onChange={(e) => setFormData({...formData, confirm_password: e.target.value})}
              className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 transition-all"
            />
          </div>

          <div className="flex items-center gap-3 justify-end pt-2">
            <button 
              type="button" 
              onClick={onCancel} 
              className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 rounded-xl transition-all"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isLoading}
              className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white bg-primary rounded-xl hover:bg-primary/90 shadow-sm disabled:opacity-50 transition-all cursor-pointer"
            >
              {isLoading && <Loader2 size={16} className="animate-spin" />}
              Change Password
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}


// ── Exam Detail Modal ───────────────────────────────────────────────────────
function ExamDetailModal({
  isOpen,
  exam,
  onClose,
}: {
  isOpen: boolean;
  exam: AdminUserExamHistoryItem | null;
  onClose: () => void;
}) {
  if (!isOpen || !exam) return null;

  const scoreNum = parseFloat(exam.score);
  const isPassed = exam.result === "Pass";
  const isInProgress = exam.status === "in_progress";

  const getResultIcon = () => {
    if (isPassed) return <CheckCircle2 size={28} className="text-emerald-500" />;
    if (isInProgress) return <Clock size={28} className="text-amber-500" />;
    return <XCircle size={28} className="text-red-500" />;
  };

  const getResultColor = () => {
    if (isPassed) return "text-emerald-600";
    if (isInProgress) return "text-amber-600";
    return "text-red-500";
  };

  const getResultBg = () => {
    if (isPassed) return "from-emerald-50 to-emerald-100/50 border-emerald-200";
    if (isInProgress) return "from-amber-50 to-amber-100/50 border-amber-200";
    return "from-red-50 to-red-100/50 border-red-200";
  };

  // Score ring
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scoreNum / 100) * circumference;
  const strokeColor = isPassed ? "#10b981" : isInProgress ? "#f59e0b" : "#ef4444";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <FileText size={20} className="text-primary" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Exam Details</h3>
              <p className="text-xs text-slate-400">Detailed exam performance</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
          >
            <X size={18} className="text-slate-400" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-5">
          {/* Exam Name */}
          <div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">
              Exam Name
            </p>
            <p className="text-base font-semibold text-slate-800">
              {exam.exam_name}
            </p>
          </div>

          {/* Score Ring + Result Banner */}
          <div
            className={`flex items-center gap-5 p-5 rounded-2xl bg-gradient-to-r border ${getResultBg()}`}
          >
            {/* Score Ring */}
            <div className="relative shrink-0">
              <svg width="100" height="100" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  transform="rotate(-90 50 50)"
                  className="transition-all duration-700 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`text-lg font-bold ${getResultColor()}`}>
                  {exam.score}
                </span>
              </div>
            </div>

            {/* Result Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                {getResultIcon()}
                <span className={`text-xl font-bold ${getResultColor()}`}>
                  {exam.result}
                </span>
              </div>
              <p className="text-sm text-slate-500">
                {isPassed
                  ? "Great job! This exam was passed successfully."
                  : isInProgress
                    ? "This exam is still in progress."
                    : "This exam was not passed. Review and retry."}
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <Calendar size={14} className="text-slate-400" />
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Date Taken
                </p>
              </div>
              <p className="text-sm font-bold text-slate-800 mt-1">
                {exam.date_taken}
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <HelpCircle size={14} className="text-slate-400" />
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Total Questions
                </p>
              </div>
              <p className="text-sm font-bold text-slate-800 mt-1">
                {exam.total_questions}
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle2 size={14} className="text-emerald-400" />
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Correct Answers
                </p>
              </div>
              <p className="text-sm font-bold text-emerald-600 mt-1">
                {exam.correct_answers}
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <XCircle size={14} className="text-red-400" />
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Wrong Answers
                </p>
              </div>
              <p className="text-sm font-bold text-red-500 mt-1">
                {exam.total_questions - exam.correct_answers}
              </p>
            </div>
          </div>

          {/* Status */}
          <div className="flex items-center justify-between py-3 px-4 bg-slate-50 rounded-xl">
            <span className="text-sm text-slate-500">Status</span>
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${
                exam.status === "completed"
                  ? "bg-blue-50 text-primary"
                  : "bg-amber-50 text-amber-600"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  exam.status === "completed" ? "bg-blue-500" : "bg-amber-500"
                }`}
              />
              {exam.status === "completed" ? "Completed" : "In Progress"}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────
export default function UserProfileDetail() {
  const params = useParams();
  const router = useRouter();
  const userId = params.id as string;

  const { data: profileData, isLoading: isProfileLoading } =
    useGetAdminUserProfileQuery(userId);
  const { data: examHistoryData, isLoading: isExamLoading } =
    useGetAdminUserExamHistoryQuery(userId);

  const [disableAccount, { isLoading: isDisabling }] =
    useDisableUserAccountMutation();
  const [restoreAccount, { isLoading: isRestoring }] =
    useRestoreUserAccountMutation();
  const [changePassword, { isLoading: isResetting }] =
    useAdminChangePasswordMutation();

  const [showDisableModal, setShowDisableModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [selectedExam, setSelectedExam] = useState<AdminUserExamHistoryItem | null>(null);

  const profile = profileData?.data;
  const examHistory = examHistoryData?.data ?? [];

  const handleDisableAccount = async () => {
    try {
      await disableAccount(userId).unwrap();
      toast.success("Account has been disabled successfully.");
      setShowDisableModal(false);
      // Redirect to users table immediately
      router.push("/admin/users");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to disable account.");
    }
  };

  const handleRestoreAccount = async () => {
    try {
      await restoreAccount(userId).unwrap();
      toast.success("Account has been restored successfully.");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to restore account.");
    }
  };
  const handleResetPassword = async (formData: any) => {
    try {
      await changePassword({
        email: formData.email,
        current_password: formData.current_password,
        new_password: formData.new_password,
      }).unwrap();
      toast.success("Password updated successfully.");
      setShowResetModal(false);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to reset password.");
    }
  };

  // ── Skeleton Loaders ──────────────────────────────────────────────────────
  if (isProfileLoading) {
    return (
      <div className="mx-auto flex flex-col gap-6 animate-pulse">
        <div className="h-4 w-48 bg-slate-200 rounded" />
        <div className="bg-white border border-slate-100 rounded-2xl p-6">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-full bg-slate-200" />
            <div className="space-y-2 flex-1">
              <div className="h-6 w-40 bg-slate-200 rounded" />
              <div className="h-4 w-56 bg-slate-100 rounded" />
              <div className="h-3 w-32 bg-slate-100 rounded" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-4">
            <div className="h-4 w-28 bg-slate-200 rounded" />
            <div className="space-y-3">
              <div className="h-4 w-full bg-slate-100 rounded" />
              <div className="h-4 w-full bg-slate-100 rounded" />
              <div className="h-4 w-full bg-slate-100 rounded" />
            </div>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl p-6 space-y-4">
            <div className="h-4 w-28 bg-slate-200 rounded" />
            <div className="space-y-3">
              <div className="h-4 w-full bg-slate-100 rounded" />
              <div className="h-4 w-full bg-slate-100 rounded" />
              <div className="h-4 w-full bg-slate-100 rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="mx-auto flex flex-col items-center justify-center py-20">
        <p className="text-slate-500 text-sm">User not found.</p>
        <Link
          href="/admin/users"
          className="mt-3 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
        >
          ← Back to Users
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto flex flex-col gap-6">
      {/* ── Breadcrumb ── */}
      <nav className="flex items-center gap-2 text-sm">
        <Link
          href="/admin/users"
          className="text-primary font-medium hover:text-primary/80 transition-colors"
        >
          Users
        </Link>
        <ChevronRight size={14} className="text-slate-400" />
        <span className="text-slate-500">{profile.fullName}</span>
      </nav>

      {/* ── Profile Card ── */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <ProfileAvatar name={profile?.fullName} url={profile?.avatar_url} />
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                {profile?.fullName}
              </h1>
              <div className="flex items-center gap-1.5 mt-1">
                <Mail size={14} className="text-slate-400" />
                <span className="text-sm text-slate-500">{profile?.email}</span>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Calendar size={14} className="text-slate-400" />
                <span className="text-sm text-slate-400">
                  Member Since: {profile?.member_since || "—"}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowResetModal(true)}
              className="px-5 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all cursor-pointer"
            >
              Reset Password
            </button>
            {profile?.account_details?.subscription_status === "Inactive" ? (
              <button
                onClick={handleRestoreAccount}
                disabled={isRestoring}
                className="px-5 py-2.5 text-sm font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-xl hover:bg-emerald-100 transition-all cursor-pointer disabled:opacity-50"
              >
                {isRestoring ? "Restoring..." : "Restore Account"}
              </button>
            ) : (
              <button
                onClick={() => setShowDisableModal(true)}
                className="px-5 py-2.5 text-sm font-semibold text-red-500 bg-white border border-red-200 rounded-xl hover:bg-red-50 hover:border-red-300 transition-all cursor-pointer"
              >
                Disable Account
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Account Details + Payment Status ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Account Details */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6">
          <h2 className="text-base font-bold text-primary mb-5">
            Account Details
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">License Type</span>
              <span className="text-sm font-bold text-slate-800">
                {profile?.account_details?.license_type === "RN"
                  ? "RN (Registered Nurse)"
                  : profile?.account_details?.license_type === "LPN"
                    ? "LPN (Licensed Practical Nurse)"
                    : profile?.account_details?.license_type || "—"}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Primary Platform</span>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                {profile?.account_details?.platform === "ios" ||
                profile?.account_details?.platform === "android" ? (
                  <Smartphone size={16} className="text-slate-500" />
                ) : (
                  <Monitor size={16} className="text-slate-500" />
                )}
                {profile?.account_details?.platform === "ios"
                  ? "iOS"
                  : profile?.account_details?.platform === "android"
                    ? "Android"
                    : (profile?.account_details?.platform || "web").charAt(0).toUpperCase() +
                      (profile?.account_details?.platform || "web").slice(1)}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">
                Subscription Status
              </span>
              <SubscriptionStatusBadge
                status={profile?.account_details?.subscription_status || "Inactive"}
              />
            </div>
          </div>
        </div>

        {/* Payment Status */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6">
          <h2 className="text-base font-bold text-slate-800 mb-5">
            Payment Status
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Last Payment</span>
              <span className="text-sm font-bold text-slate-800">
                {profile?.payment_status?.last_payment || "$0.00"}
                {profile?.payment_status?.last_payment && profile?.payment_status?.last_payment !== "$0.00" &&
                  ` on ${profile?.payment_status?.last_payment_date}`}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Next Billing Date</span>
              <span className="text-sm font-bold text-slate-800">
                {profile?.payment_status?.next_billing_date || "—"}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Payment Method</span>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                <CreditCard size={16} className="text-slate-400" />
                {profile?.payment_status?.payment_method || "N/A"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Exam History ── */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">Exam History</h2>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block">
          {/* Table header */}
          <div className="grid grid-cols-[2.5fr_1.2fr_0.8fr_1fr_0.6fr] gap-4 px-6 py-3 border-b border-slate-100 bg-slate-50/50">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Exam Name
            </span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Date Taken
            </span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Score
            </span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Result
            </span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider text-center">
              Actions
            </span>
          </div>

          {/* Loading */}
          {isExamLoading && (
            <div className="divide-y divide-slate-50">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[2.5fr_1.2fr_0.8fr_1fr_0.6fr] gap-4 px-6 py-4 animate-pulse"
                >
                  <div className="h-4 w-48 bg-slate-200 rounded" />
                  <div className="h-4 w-24 bg-slate-200 rounded" />
                  <div className="h-4 w-10 bg-slate-200 rounded" />
                  <div className="h-6 w-12 bg-slate-200 rounded-full" />
                  <div className="flex justify-center">
                    <div className="h-4 w-4 bg-slate-200 rounded" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Rows */}
          {!isExamLoading && (
            <div className="divide-y divide-slate-50">
              {examHistory.length === 0 ? (
                <div className="px-6 py-12 text-center">
                  <p className="text-sm text-slate-400">
                    No exam history found.
                  </p>
                </div>
              ) : (
                examHistory.map((exam, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-[2.5fr_1.2fr_0.8fr_1fr_0.6fr] gap-4 items-center px-6 py-3.5 hover:bg-slate-50/60 transition-colors"
                  >
                    <span className="text-sm text-slate-700 font-medium">
                      {exam.exam_name}
                    </span>
                    <span className="text-sm text-slate-500">
                      {exam.date_taken}
                    </span>
                    <span className="text-sm font-bold text-slate-800">
                      {exam.score}
                    </span>
                    <ResultBadge result={exam.result} />
                    <div className="flex justify-center">
                      <button
                        onClick={() => setSelectedExam(exam)}
                        className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                      >
                        <Eye size={16} className="text-slate-400" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Load more */}
          {examHistory.length > 0 && (
            <div className="flex justify-center py-4 border-t border-slate-50">
              <button className="text-sm font-medium text-slate-500 hover:text-primary transition-colors cursor-pointer">
                Load more history
              </button>
            </div>
          )}
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden">
          {isExamLoading && (
            <div className="p-4 space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="border border-slate-100 rounded-xl p-4 animate-pulse space-y-2"
                >
                  <div className="h-4 w-48 bg-slate-200 rounded" />
                  <div className="h-3 w-24 bg-slate-100 rounded" />
                  <div className="flex gap-2">
                    <div className="h-6 w-12 bg-slate-200 rounded" />
                    <div className="h-6 w-12 bg-slate-200 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!isExamLoading && (
            <div className="p-4 space-y-3">
              {examHistory.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-sm text-slate-400">
                    No exam history found.
                  </p>
                </div>
              ) : (
                examHistory.map((exam, index) => (
                  <div
                    key={index}
                    className="border border-slate-100 rounded-xl p-4 hover:shadow-sm transition-all"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-sm font-semibold text-slate-800 pr-2">
                        {exam.exam_name}
                      </p>
                      <button
                        onClick={() => setSelectedExam(exam)}
                        className="p-1 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer shrink-0"
                      >
                        <Eye size={16} className="text-slate-400" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-400 mb-3">
                      {exam.date_taken}
                    </p>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-slate-800">
                        {exam.score}
                      </span>
                      <ResultBadge result={exam.result} />
                    </div>
                  </div>
                ))
              )}

              {examHistory.length > 0 && (
                <button className="w-full text-sm font-medium text-slate-500 hover:text-primary transition-colors py-3 cursor-pointer">
                  Load more history
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Modals ── */}
      <ConfirmModal
        isOpen={showDisableModal}
        title="Disable User Account"
        description={`Are you sure you want to disable ${profile?.fullName}'s account? They will no longer be able to log in.`}
        confirmLabel="Disable Account"
        isLoading={isDisabling}
        onConfirm={handleDisableAccount}
        onCancel={() => setShowDisableModal(false)}
      />

      <ResetPasswordModal
        isOpen={showResetModal}
        email={profile?.email || ""}
        isLoading={isResetting}
        onConfirm={handleResetPassword}
        onCancel={() => setShowResetModal(false)}
      />

      <ExamDetailModal 
        isOpen={!!selectedExam}
        exam={selectedExam}
        onClose={() => setSelectedExam(null)}
      />
    </div>
  );
}
