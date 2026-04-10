"use client";

import { useGetProfileQuery } from "@/redux/features/api/auth/authApi";
import { Bell } from "lucide-react";


export default function DashboardHeader() {
 const { data: user, isLoading: isProfileLoading } = useGetProfileQuery();

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-slate-100 shrink-0">
      <div className="flex items-center justify-between px-4 py-3 md:px-6 lg:px-8">
        {/* Left: Welcome (offset for mobile hamburger) */}
        <div className="pl-10 lg:pl-0">
          <p className="text-xs text-slate-400 font-medium">Welcome, {user?.data?.fullName || "Guest"}</p>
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

          {/* Avatar */}
          <button className="w-9 h-9 rounded-xl overflow-hidden border-2 border-blue-100 hover:border-blue-400 transition-colors shrink-0">
            <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-sm  font-bold">
              S
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
