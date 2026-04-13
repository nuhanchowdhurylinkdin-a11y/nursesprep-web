"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Monitor,
  Smartphone,
  SlidersHorizontal,
} from "lucide-react";
import { 
  useGetAdminUsersQuery,
  useGetDeletedUsersQuery,
  useRestoreUserAccountMutation,
  useDisableUserAccountMutation
} from "@/redux/features/api/admin/adminUserManageApi";
import type { AdminUserListItem } from "@/types/admin-user";
import { RotateCcw, Ban } from "lucide-react";
import toast from "react-hot-toast";
import { Pagination } from "@/components/ui/Pagination";

// ── Subscription badge ──────────────────────────────────────────────────────
function SubscriptionBadge({ status }: { status: string }) {
  const map: Record<string, { dot: string; bg: string; text: string }> = {
    "Active Premium": {
      dot: "bg-emerald-500",
      bg: "bg-emerald-50",
      text: "text-emerald-700",
    },
    Premium: {
      dot: "bg-emerald-500",
      bg: "bg-emerald-50",
      text: "text-emerald-700",
    },
    Active: {
      dot: "bg-emerald-500",
      bg: "bg-emerald-50",
      text: "text-emerald-700",
    },
    Trial: {
      dot: "bg-amber-500",
      bg: "bg-amber-50",
      text: "text-amber-700",
    },
    Expired: {
      dot: "bg-red-500",
      bg: "bg-red-50",
      text: "text-red-600",
    },
    "No Subscription": {
      dot: "bg-slate-400",
      bg: "bg-slate-100",
      text: "text-slate-600",
    },
  };

  const style = map[status] ?? {
    dot: "bg-slate-400",
    bg: "bg-slate-100",
    text: "text-slate-600",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${style.bg} ${style.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {status}
    </span>
  );
}

// ── License badge ───────────────────────────────────────────────────────────
function LicenseBadge({ license }: { license: string }) {
  return (
    <span className="inline-flex items-center justify-center text-xs font-bold text-white bg-primary rounded-md px-3 py-1 min-w-[40px]">
      {license}
    </span>
  );
}

// ── Platform cell ───────────────────────────────────────────────────────────
function PlatformCell({ platform = "" }: { platform?: string }) {
  const safePlatform = platform || "";
  const label =
    safePlatform.toLowerCase() === "ios"
      ? "iOS"
      : safePlatform.charAt(0).toUpperCase() + safePlatform.slice(1);
  const isMobile =
    safePlatform.toLowerCase() === "ios" || safePlatform.toLowerCase() === "android";

  return (
    <div className="flex items-center gap-2 text-sm text-slate-600">
      {isMobile ? (
        <Smartphone size={16} className="text-slate-400" />
      ) : (
        <Monitor size={16} className="text-slate-400" />
      )}
      {label}
    </div>
  );
}

// ── Time ago helper ─────────────────────────────────────────────────────────
function timeAgo(dateStr: string | null): string {
  if (!dateStr) return "Never";
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} mins ago`;

  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24)
    return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30)
    return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) > 1 ? "s" : ""} ago`;

  return `${Math.floor(diffDays / 30)} month${Math.floor(diffDays / 30) > 1 ? "s" : ""} ago`;
}

// ── Avatar component ────────────────────────────────────────────────────────
function UserAvatar({
  name,
  url,
  size = 40,
}: {
  name: string;
  url: string | null;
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
        className="rounded-full overflow-hidden shrink-0 border-2 border-white shadow-sm"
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
      className="rounded-full bg-slate-200 flex items-center justify-center shrink-0 border-2 border-white shadow-sm"
      style={{ width: size, height: size }}
    >
      <span className="text-xs font-bold text-slate-500">{initials}</span>
    </div>
  );
}

// ── Filter dropdown ─────────────────────────────────────────────────────────
function FilterDropdown({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 px-4 py-2.5 rounded-xl hover:border-slate-300 transition-all cursor-pointer whitespace-nowrap"
      >
        {label}: {value}
        <ChevronDown size={14} className="text-slate-400" />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full mt-1 right-0 bg-white border border-slate-200 rounded-xl shadow-lg z-20 min-w-[180px] py-1">
            {options.map((opt) => (
              <button
                key={opt}
                onClick={() => {
                  onChange(opt);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 transition-colors cursor-pointer ${
                  value === opt
                    ? "text-primary font-semibold"
                    : "text-slate-600"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────
export default function UserManagementTable() {
  const [view, setView] = useState<"active" | "deleted">("active");
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [licenseFilter, setLicenseFilter] = useState("All");
  const [subscriptionFilter, setSubscriptionFilter] = useState("All");
  const [platformFilter, setPlatformFilter] = useState("All");

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const queryParams = {
    page: currentPage,
    limit: 10,
    ...(debouncedSearch && { search: debouncedSearch }),
    ...(licenseFilter !== "All" && { license: licenseFilter }),
    ...(subscriptionFilter !== "All" && {
      subscription: subscriptionFilter,
    }),
    ...(platformFilter !== "All" && { platform: platformFilter }),
  };

  // Active users query
  const { data: activeRes, isLoading: isLoadingActive, isFetching: isFetchingActive } = useGetAdminUsersQuery(queryParams, {
    skip: view !== "active"
  });

  // Deleted users query
  const { data: deletedRes, isLoading: isLoadingDeleted, isFetching: isFetchingDeleted } = useGetDeletedUsersQuery(queryParams, {
    skip: view !== "deleted"
  });

  const [restoreAccount, { isLoading: isRestoring }] = useRestoreUserAccountMutation();
  const [disableAccount, { isLoading: isDisabling }] = useDisableUserAccountMutation();

  const users: any[] = view === "active" ? (activeRes?.data?.data ?? []) : (deletedRes?.data?.data ?? []);
  const isLoading = view === "active" ? isLoadingActive : isLoadingDeleted;
  const isFetching = view === "active" ? isFetchingActive : isFetchingDeleted;
  const totalItems = view === "active" ? (activeRes?.data?.total_items ?? 0) : (deletedRes?.data?.total_items ?? 0);
  const totalPages = view === "active" ? (activeRes?.data?.total_pages ?? 1) : (deletedRes?.data?.total_pages ?? 1);
  const perPage = view === "active" ? (activeRes?.data?.per_page ?? 5) : (deletedRes?.data?.per_page ?? 5);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Build page numbers array
  const getPageNumbers = (): (number | string)[] => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages: (number | string)[] = [1];
    if (currentPage > 3) pages.push("...");
    for (
      let i = Math.max(2, currentPage - 1);
      i <= Math.min(totalPages - 1, currentPage + 1);
      i++
    ) {
      pages.push(i);
    }
    if (currentPage < totalPages - 2) pages.push("...");
    pages.push(totalPages);
    return pages;
  };

  const startItem = (currentPage - 1) * perPage + 1;
  const endItem = Math.min(currentPage * perPage, totalItems);

  const handleRestore = async (id: string, name: string) => {
    toast((t) => (
      <div className="flex flex-col gap-3 p-1">
        <p className="text-xs font-bold text-slate-800 leading-relaxed">
          Restore account for <span className="text-primary">{name}</span>? <br/>
          <span className="text-slate-500 font-medium italic">User will be assigned a free plan and regain login access.</span>
        </p>
        <div className="flex items-center justify-end gap-2 text-xs">
           <button 
             onClick={() => toast.dismiss(t.id)}
             className="px-3 py-1.5 font-bold text-slate-400 hover:text-slate-600 transition-colors"
           >
             Cancel
           </button>
           <button 
             onClick={async () => {
               toast.dismiss(t.id);
               try {
                 await restoreAccount(id).unwrap();
                 toast.success("Account restored successfully");
               } catch (error: any) {
                 toast.error(error?.data?.message || "Failed to restore account");
               }
             }}
             className="px-4 py-1.5 font-bold bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg shadow-sm transition-colors"
           >
             Restore Access
           </button>
        </div>
      </div>
    ), { duration: 6000, position: "top-center", style: { minWidth: '320px' } });
  };

  const handleDisable = async (id: string, name: string) => {
    toast((t) => (
      <div className="flex flex-col gap-3 p-1">
        <p className="text-xs font-bold text-slate-800 leading-relaxed">
          Disable account for <span className="text-primary">{name}</span>? <br/>
          <span className="text-red-500 font-medium italic">User will no longer be able to log in or use the app.</span>
        </p>
        <div className="flex items-center justify-end gap-2 text-xs">
           <button 
             onClick={() => toast.dismiss(t.id)}
             className="px-3 py-1.5 font-bold text-slate-400 hover:text-slate-600 transition-colors"
           >
             Cancel
           </button>
           <button 
             onClick={async () => {
               toast.dismiss(t.id);
               try {
                 await disableAccount(id).unwrap();
                 toast.success("Account disabled successfully");
               } catch (error: any) {
                 toast.error(error?.data?.message || "Failed to disable account");
               }
             }}
             className="px-4 py-1.5 font-bold bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-sm transition-colors"
           >
             Yes, Disable
           </button>
        </div>
      </div>
    ), { duration: 6000, position: "top-center", style: { minWidth: '320px' } });
  };

  return (
    <div className="mx-auto flex flex-col gap-6">
      {/* ── Header ── */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage and monitor all nurse practitioners and students.
          </p>
        </div>
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl w-fit">
          <button 
            onClick={() => setView("active")}
            className={`px-4 py-1.5 text-xs font-bold cursor-pointer rounded-lg transition-all ${view === "active" ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
          >
            Active Users
          </button>
          <button 
            onClick={() => setView("deleted")}
            className={`px-4 py-1.5 text-xs font-bold cursor-pointer   rounded-lg transition-all ${view === "deleted" ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
          >
            Deleted Accounts
          </button>
        </div>
      </div>

      {/* ── Table Card ── */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        {/* ── Search & Filters ── */}
        <div className="px-5 py-4 border-b border-slate-100">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 w-full lg:max-w-md">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search by name, email, or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-slate-200 pl-11 pr-4 py-2.5 rounded-xl text-sm placeholder:text-slate-400 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
              />
            </div>

            {/* Filters */}
            <div className="flex items-center gap-2 flex-wrap">
              <FilterDropdown
                label="License"
                value={licenseFilter}
                options={["All", "RN", "LPN"]}
                onChange={(v) => {
                  setLicenseFilter(v);
                  setCurrentPage(1);
                }}
              />
              <FilterDropdown
                label="Subscription"
                value={subscriptionFilter}
                options={[
                  "All",
                  "Active Premium",
                  "Trial",
                  "Expired",
                  "No Subscription",
                ]}
                onChange={(v) => {
                  setSubscriptionFilter(v);
                  setCurrentPage(1);
                }}
              />
              <FilterDropdown
                label="Platform"
                value={platformFilter}
                options={["All", "Web", "iOS", "Android"]}
                onChange={(v) => {
                  setPlatformFilter(v);
                  setCurrentPage(1);
                }}
              />

              {/* Filter icon button */}
              <button className="p-2.5 border border-slate-200 rounded-xl hover:border-slate-300 transition-all cursor-pointer">
                <SlidersHorizontal size={16} className="text-slate-500" />
              </button>
            </div>
          </div>
        </div>

        {/* ── Desktop Table ── */}
        <div className="hidden md:block">
          {/* Table Header */}
          <div className={`grid ${view === "active" ? "grid-cols-[2fr_0.7fr_1.2fr_0.8fr_0.9fr_1fr_1fr]" : "grid-cols-[2fr_1fr_1fr_1fr_1fr]"} gap-3 px-5 py-3 border-b border-slate-100 bg-slate-50/50`}>
            {view === "active" ? (
              <>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">User</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">License</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Subscription</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Plan</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Platform</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Last Active</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</span>
              </>
            ) : (
              <>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">User</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Role</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Signed Up</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Deleted At</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</span>
              </>
            )}
          </div>

          {/* Loading state */}
          {(isLoading || isFetching) && (
            <div className="divide-y divide-slate-50">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[2fr_0.7fr_1.2fr_0.8fr_0.9fr_1fr_1fr] gap-3 px-5 py-4 animate-pulse"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-200" />
                    <div className="space-y-2 flex-1">
                      <div className="h-3 w-28 bg-slate-200 rounded" />
                      <div className="h-2.5 w-36 bg-slate-100 rounded" />
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="h-6 w-10 bg-slate-200 rounded" />
                  </div>
                  <div className="flex items-center">
                    <div className="h-6 w-16 bg-slate-200 rounded-full" />
                  </div>
                  <div className="flex items-center">
                    <div className="h-4 w-12 bg-slate-200 rounded" />
                  </div>
                  <div className="flex items-center">
                    <div className="h-4 w-12 bg-slate-200 rounded" />
                  </div>
                  <div className="flex items-center">
                    <div className="h-4 w-20 bg-slate-200 rounded" />
                  </div>
                  <div className="flex items-center justify-end">
                    <div className="h-4 w-20 bg-slate-200 rounded" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Table Rows */}
          {!isLoading && !isFetching && (
            <div className="divide-y divide-slate-50">
              {users.length === 0 ? (
                <div className="px-5 py-12 text-center">
                  <p className="text-sm text-slate-400">No users found.</p>
                </div>
              ) : (
                users.map((user) => (
                  <div
                    key={user.id}
                    className={`grid ${view === "active" ? "grid-cols-[2fr_0.7fr_1.2fr_0.8fr_0.9fr_1fr_1fr]" : "grid-cols-[2fr_1fr_1fr_1fr_1fr]"} gap-3 items-center px-5 py-3.5 hover:bg-slate-50/60 transition-colors`}
                  >
                    {/* User */}
                    <div className="flex items-center gap-3 min-w-0">
                      <UserAvatar
                        name={user.fullName}
                        url={user.avatar_url}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-800 truncate">
                          {user.fullName}
                        </p>
                        <p className="text-xs text-slate-400 truncate">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    {view === "active" ? (
                      <>
                        {/* License */}
                        <div>
                          <LicenseBadge license={user.license_type ?? "—"} />
                        </div>

                        {/* Subscription */}
                        <div>
                          <SubscriptionBadge status={user.subscription_status} />
                        </div>

                        {/* Plan */}
                        <div>
                          <span className="text-sm font-medium text-slate-600">
                            {user.plan_name ?? "—"}
                          </span>
                        </div>

                        {/* Platform */}
                        <PlatformCell platform={user.platform} />

                        {/* Last Active */}
                        <span className="text-sm text-slate-500">
                          {timeAgo(user.lastActive)}
                        </span>

                        {/* Actions */}
                        <div className="flex items-center justify-end gap-3">
                          <Link
                            href={`/admin/users/${user.id}`}
                            className="text-xs font-bold text-primary hover:text-primary/80 transition-colors"
                          >
                            View
                          </Link>
                          <button 
                            onClick={() => handleDisable(user.id, user.fullName)}
                            disabled={isDisabling}
                            className="flex items-center gap-1.5 text-[10px] font-bold text-red-500 hover:text-red-600 bg-red-50 px-2.5 py-1 rounded-lg transition-all disabled:opacity-50 cursor-pointer"
                          >
                            <Ban size={10} /> Disable
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Role */}
                        <span className="text-sm font-bold text-slate-800 capitalize">
                          {user.role}
                        </span>
                        {/* Signed Up */}
                        <span className="text-sm text-slate-500">
                          {user.created_at ? new Date(user.created_at).toLocaleDateString() : "—"}
                        </span>
                        {/* Deleted At */}
                        <span className="text-sm text-red-500 font-semibold">
                          {timeAgo(user.deleted_at)}
                        </span>
                        
                        {/* Actions */}
                        <div className="flex items-center justify-end">
                          <button 
                            onClick={() => handleRestore(user.id, user.fullName)}
                            disabled={isRestoring}
                            className="flex items-center gap-2 text-xs font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg transition-all disabled:opacity-50 cursor-pointer"
                          >
                            <RotateCcw size={12} /> Restore Access
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* ── Mobile Cards ── */}
        <div className="md:hidden">
          {(isLoading || isFetching) && (
            <div className="p-4 space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="border border-slate-100 rounded-xl p-4 animate-pulse space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-200" />
                    <div className="space-y-2 flex-1">
                      <div className="h-3 w-28 bg-slate-200 rounded" />
                      <div className="h-2.5 w-40 bg-slate-100 rounded" />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="h-6 w-10 bg-slate-200 rounded" />
                    <div className="h-6 w-16 bg-slate-200 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!isLoading && !isFetching && (
            <div className="p-4 space-y-3">
              {users.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-sm text-slate-400">No users found.</p>
                </div>
              ) : (
                users.map((user) => (
                  <div
                    key={user.id}
                    className="border border-slate-100 rounded-xl p-4 hover:shadow-sm transition-all"
                  >
                    {/* User info */}
                    <div className="flex items-center gap-3 min-w-0 mb-3">
                      <UserAvatar
                        name={user.fullName}
                        url={user.avatar_url}
                        size={36}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-800 truncate">
                          {user.fullName}
                        </p>
                        <p className="text-xs text-slate-400 truncate">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    {view === "active" ? (
                      <>
                        {/* Badges row */}
                        <div className="flex items-center gap-2 mb-3 flex-wrap">
                          <LicenseBadge license={user.license_type ?? "—"} />
                          <SubscriptionBadge status={user.subscription_status} />
                          <span className="text-xs font-medium text-slate-500 bg-slate-50 px-2.5 py-1 rounded-full">
                            {user.plan_name || "Free"}
                          </span>
                        </div>

                        {/* Bottom row */}
                        <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                          <div className="flex items-center gap-3">
                            <PlatformCell platform={user.platform} />
                            <span className="text-xs text-slate-400">
                              · {timeAgo(user.lastActive)}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                             <Link
                                href={`/admin/users/${user.id}`}
                                className="text-xs font-bold text-primary px-2 py-1"
                              >
                                View
                              </Link>
                              <button 
                                onClick={() => handleDisable(user.id, user.fullName)}
                                disabled={isDisabling}
                                className="text-[10px] font-bold text-red-500 bg-red-50 px-2 py-1 rounded-lg"
                              >
                                Disable
                              </button>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center gap-2 mb-3">
                           <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg capitalize">{user.role}</span>
                           <span className="text-xs text-slate-400 italic">Signed up: {new Date(user.created_at).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                           <span className="text-xs text-red-500 font-semibold">Deleted {timeAgo(user.deleted_at)}</span>
                           <button 
                            onClick={() => handleRestore(user.id, user.fullName)}
                            disabled={isRestoring}
                            className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg transition-all"
                          >
                            <RotateCcw size={12} /> Restore
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* ── Pagination ── */}
        {!isLoading && totalItems > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between px-5 py-4 border-t border-slate-100 gap-3">
             <p className="text-sm text-slate-500">
               Showing <span className="font-semibold text-slate-700">{startItem}</span> to <span className="font-semibold text-slate-700">{endItem}</span> of <span className="font-semibold text-slate-700">{totalItems}</span> {view === "active" ? "users" : "deleted accounts"}
             </p>

             <Pagination 
               current={currentPage}
               total={totalPages}
               onChange={handlePageChange}
             />
          </div>
        )}
      </div>

      {/* ── Footer ── */}
      <p className="text-center text-[11px] text-slate-300 pb-2">
        © 2024 NursePrep Pro Medical SaaS. All rights reserved.
      </p>
    </div>
  );
}
