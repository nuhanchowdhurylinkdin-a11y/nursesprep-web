"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { useGetProfileQuery } from "@/redux/features/api/auth/authApi";
import { baseApi } from "@/redux/features/api/baseApi";
import { clearAuth } from "@/redux/features/slice/authSlice";
import { deleteCookie, getCookie } from "@/utils/cookie";
import { Bell, ChevronDown, LogOut, User as UserIcon } from "lucide-react";

export default function DashboardHeader() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();
  const token = getCookie("accessToken");
  const { data: profileResponse } = useGetProfileQuery(undefined, {
    skip: !token,
  });
  const user = profileResponse?.data;

  const handleLogout = () => {
    dispatch(clearAuth());
    dispatch(baseApi.util.resetApiState());
    deleteCookie("accessToken");
    deleteCookie("refreshToken");
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-slate-100 shrink-0">
      <div className="flex items-center justify-between px-4 py-3 md:px-6 lg:px-8">
        {/* Left: Welcome (offset for mobile hamburger) */}
        <div className="pl-10 lg:pl-0">
          <p className="text-xs text-slate-400 font-medium">
            Welcome, {user?.fullName || "Guest"}
          </p>
          <p className="text-sm  text-slate-500">RN Candidate</p>
        </div>

        {/* Right: Notification + Avatar */}
        <div className="flex items-center gap-3">
          {/* Notification Bell */}
          <button className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors">
            <Bell size={18} />
            {/* Notification dot */}
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full border-2 border-white" />
          </button>

          {/* User Avatar Dropdown */}
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-1.5 px-1.5 py-1 rounded-full hover:bg-gray-100 transition cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl overflow-hidden border-2 border-blue-100 hover:border-blue-400 transition-colors shrink-0">
                {user?.avatar_url ? (
                  <Image
                    src={user.avatar_url}
                    alt={user?.fullName || "User"}
                    width={36}
                    height={36}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-sm  font-bold">
                    {user?.fullName?.charAt(0) || "U"}
                  </div>
                )}
              </div>
              <ChevronDown
                size={14}
                className={`text-slate-500 transition-transform ${open ? "rotate-180" : ""}`}
              />
            </button>

            {open && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setOpen(false)}
                />
                <div className="absolute right-0 mt-3 w-56 bg-white border border-gray-100 rounded-2xl shadow-xl z-20 overflow-hidden py-1 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-4 py-3 border-b border-gray-50 bg-gray-50/50">
                    <p className="text-sm font-bold text-gray-900 truncate">
                      {user?.fullName || "User"}
                    </p>
                    <p className="text-[11px] text-gray-500 truncate mt-0.5">
                      {user?.email}
                    </p>
                  </div>

                  <div className="p-1">
                    <Link
                      href="/user/profile"
                      className="flex items-center gap-2.5 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-colors"
                      onClick={() => setOpen(false)}
                    >
                      <UserIcon size={16} />
                      Profile
                    </Link>

                    <button
                      className="flex items-center gap-2.5 w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-xl transition-colors font-medium mt-0.5"
                      onClick={() => {
                        setOpen(false);
                        handleLogout();
                      }}
                    >
                      <LogOut size={16} />
                      Sign Out
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
