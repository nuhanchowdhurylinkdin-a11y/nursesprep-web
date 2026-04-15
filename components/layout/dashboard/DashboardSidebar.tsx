"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  History,
  User,
  LogOut,
  Menu,
  X,
  BookOpenCheck,
  Play,
} from "lucide-react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import toast from "react-hot-toast";
import { useAppDispatch } from "@/redux/store/hooks";
import { clearAuth } from "@/redux/features/slice/authSlice";
import { deleteCookie, setCookie } from "@/utils/cookie";
import { useRouter } from "next/navigation";
import { baseApi } from "@/redux/features/api/baseApi";
import { useGetResumeSessionQuery } from "@/redux/features/api/user/practiceSessionApi";

const RESUME_SESSION_STORAGE_KEY = "hyzee.resumePracticeSession";

const navItems = [
  { label: "Dashboard", href: "/user", icon: LayoutDashboard },
  {
    label: "Practice",
    href: "/user/practice",
    image: "/icons/dashboard/practice.svg",
  },
  {
    label: "Library",
    href: "/user/library",
    icon: BookOpenCheck,
  },
  { label: "History", href: "/user/history", icon: History },
  { label: "Profile", href: "/user/profile", icon: User },
];

const SidebarContent = ({
  pathname,
  setMobileOpen,
}: {
  pathname: string;
  setMobileOpen: (v: boolean) => void;
}) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { data: resumeResponse } = useGetResumeSessionQuery(undefined, {
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });
  const hasResumeSession = resumeResponse?.data?.has_resume_session === true;
  const resumeSessionId = resumeResponse?.data?.resume_session?.session_id;

  const handleLogout = () => {
    dispatch(clearAuth());
    dispatch(baseApi.util.resetApiState());
    setCookie("accessToken", "");
    setCookie("refreshToken", "");
    deleteCookie("accessToken");
    deleteCookie("refreshToken");
    toast.success("Logged out successfully");
    router.push("/login");
  };

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-6 border-b border-slate-100">
        <Link
          href="/"
          className=""
        >
          <Image src="/images/logo.png" alt="Logo" width={160} height={200} />
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ label, href, icon: Icon, image }) => {
          const isActive = pathname === href;

          const className = `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm  font-medium transition-all duration-150 group
                ${isActive
                  ? "bg-[#0F49BD1A] text-primary font-bold shadow-sm"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                }`;

          // Workaround: avoid App Router client cache issues for Practice on Vercel.
          if (href === "/user/practice") {
            return (
              <button
                key={href}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  if (typeof window !== "undefined") {
                    window.location.assign(href);
                  }
                }}
                className={className}
              >
                {Icon ? (
                  <Icon
                    className={`w-6 h-6 shrink-0 ${isActive
                      ? "text-primary "
                      : "text-slate-400 group-hover:text-slate-600"
                      }`}
                  />
                ) : (
                  <Image
                    src={image}
                    alt={label}
                    width={20}
                    height={20}
                    className={`shrink-0  ${isActive
                      ? "opacity-100 text-primary fill-blue-500"
                      : "opacity-60 group-hover:opacity-100"
                      }`}
                  />
                )}
                {label}
              </button>
            );
          }

          return (
            <Link
              key={href}
              href={href}
              prefetch={false}
              onClick={() => setMobileOpen(false)}
              className={className}
            >
              {Icon ? (
                <Icon
                  className={`w-6 h-6 shrink-0 ${isActive
                    ? "text-primary "
                    : "text-slate-400 group-hover:text-slate-600"
                    }`}
                />
              ) : (
                <Image
                  src={image}
                  alt={label}
                  width={20}
                  height={20}
                  className={`shrink-0  ${isActive
                    ? "opacity-100 text-primary fill-blue-500"
                    : "opacity-60 group-hover:opacity-100"
                    }`}
                />
              )}
              {label}
            </Link>
          );
        })}
        <button
          onClick={() => {
            handleLogout()
          }}
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl w-full cursor-pointer text-sm  font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-all"
        >
          <LogOut size={18} className="text-slate-400" />
          Logout
        </button>
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 border-t border-slate-100 space-y-1">
        {hasResumeSession && resumeSessionId ? (
          <Button
            onClick={() => {
              try {
                sessionStorage.setItem(
                  RESUME_SESSION_STORAGE_KEY,
                  JSON.stringify({ sessionId: resumeSessionId })
                );
              } catch {
                // ignore storage issues; navigation still works
              }
              setMobileOpen(false);
              router.push("/user/practice");
            }}
            className="w-full flex items-center gap-3 px-4 py-2.5! rounded-xl text-sm  font-semibold text-white bg-primary hover:bg-blue-700 transition-colors"
          >
            <Play size={16} />
            Resume Practice
          </Button>
        ) : null}
      </div>
    </div>
  );
};

export default function DashboardSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile hamburger toggle */}
      {mobileOpen || (
        <button
          className="fixed top-4 left-4 z-50 lg:hidden flex items-center justify-center w-9 h-9 rounded-lg bg-white  border border-slate-200 text-slate-600"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle sidebar"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      )}

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-100 shadow-xl transform transition-transform duration-300 lg:hidden
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {mobileOpen ? (
          <SidebarContent pathname={pathname} setMobileOpen={setMobileOpen} />
        ) : null}
      </aside>

      {/* Desktop sidebar — always visible, fixed height */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-white border-r border-slate-100 h-screen sticky top-0">
        <SidebarContent pathname={pathname} setMobileOpen={setMobileOpen} />
      </aside>
    </>
  );
}
