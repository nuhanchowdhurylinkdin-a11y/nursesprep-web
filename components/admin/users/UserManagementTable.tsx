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
import { useGetAdminUsersQuery } from "@/redux/features/api/admin/adminUserManageApi";
import type { AdminUserListItem } from "@/types/admin-user";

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
function PlatformCell({ platform }: { platform: string }) {
  const label =
    platform.toLowerCase() === "ios"
      ? "iOS"
      : platform.charAt(0).toUpperCase() + platform.slice(1);
  const isMobile =
    platform.toLowerCase() === "ios" || platform.toLowerCase() === "android";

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
    limit: 5,
    ...(debouncedSearch && { search: debouncedSearch }),
    ...(licenseFilter !== "All" && { license: licenseFilter }),
    ...(subscriptionFilter !== "All" && {
      subscription: subscriptionFilter,
    }),
    ...(platformFilter !== "All" && { platform: platformFilter }),
  };

  const { data, isLoading, isFetching } = useGetAdminUsersQuery(queryParams);

  const users: AdminUserListItem[] = data?.data?.data ?? [];
  const totalItems = data?.data?.total_items ?? 0;
  const totalPages = data?.data?.total_pages ?? 1;
  const perPage = data?.data?.per_page ?? 5;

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

  return (
    <div className="mx-auto flex flex-col gap-6">
      {/* ── Header ── */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
        <p className="text-sm text-slate-500 mt-1">
          Manage and monitor all nurse practitioners and students.
        </p>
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
          <div className="grid grid-cols-[2fr_0.7fr_1.2fr_0.8fr_0.9fr_1fr_1fr] gap-3 px-5 py-3 border-b border-slate-100 bg-slate-50/50">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              User
            </span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              License
            </span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Subscription
            </span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Plan
            </span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Platform
            </span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Last Active
            </span>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">
              Actions
            </span>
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
                    className="grid grid-cols-[2fr_0.7fr_1.2fr_0.8fr_0.9fr_1fr_1fr] gap-3 items-center px-5 py-3.5 hover:bg-slate-50/60 transition-colors"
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
                    <div className="flex items-center justify-end">
                      <Link
                        href={`/admin/users/${user.id}`}
                        className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
                      >
                        View Profile
                      </Link>
                    </div>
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

                    {/* Badges row */}
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      <LicenseBadge license={user.license_type ?? "—"} />
                      <SubscriptionBadge status={user.subscription_status} />
                      <span className="text-xs font-medium text-slate-500 bg-slate-50 px-2.5 py-1 rounded-full">
                        {user.plan_name}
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
                      <Link
                        href={`/admin/users/${user.id}`}
                        className="text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
                      >
                        View Profile
                      </Link>
                    </div>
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
              Showing{" "}
              <span className="font-semibold text-slate-700">{startItem}</span>{" "}
              to{" "}
              <span className="font-semibold text-slate-700">{endItem}</span>{" "}
              of{" "}
              <span className="font-semibold text-slate-700">{totalItems}</span>{" "}
              users
            </p>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:border-primary/30 hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                <ChevronLeft size={14} />
              </button>

              {getPageNumbers().map((p, i) =>
                typeof p === "string" ? (
                  <span
                    key={`dots-${i}`}
                    className="w-8 h-8 flex items-center justify-center text-sm text-slate-400"
                  >
                    …
                  </span>
                ) : (
                  <button
                    key={p}
                    onClick={() => handlePageChange(p)}
                    className={`w-8 h-8 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                      p === currentPage
                        ? "bg-primary text-white shadow-sm"
                        : "border border-slate-200 text-slate-600 hover:border-primary/30 hover:text-primary"
                    }`}
                  >
                    {p}
                  </button>
                ),
              )}

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:border-primary/30 hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                <ChevronRight size={14} />
              </button>
            </div>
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
