"use client";

import React, { useState } from "react";
import { Bell, Search, Menu, X, LogOut, User as UserIcon, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useGetProfileQuery } from "@/redux/features/api/auth/authApi";
import { useDispatch } from "react-redux";
import { clearAuth } from "@/redux/features/slice/authSlice";
import { deleteCookie } from "@/utils/cookie";
import { baseApi } from "@/redux/features/api/baseApi";


const navLinks = [
  { label: "Dashboard", href: "/admin" },
  { label: "Users", href: "/admin/users" },
  { label: "Questions", href: "/admin/questions" },
  { label: "Exams", href: "/admin/exams" },
  { label: "Library", href: "/admin/library" },
  { label: "Report", href: "/admin/reports" },
  { label: "Subscriptions", href: "/admin/billing" },
  { label: "Settings", href: "/admin/settings" },
];

export default function AdminDashboardHeader( { isBillingPage }: {isBillingPage: boolean} ) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();

  const { data: profileResponse } = useGetProfileQuery();
  const user = profileResponse?.data;

  const handleLogout = () => {
    dispatch(clearAuth());
    dispatch(baseApi.util.resetApiState());
    deleteCookie("accessToken");
    deleteCookie("refreshToken");
    router.push("/login");
  };


  const isActiveLink = (href: string) => {
    if (href === "/admin") {
      return pathname === "/admin";
    }
    return pathname.startsWith(href);
  };

  return (
    <header className={`sticky top-0 z-50 bg-white ${isBillingPage ? "" : "border-b border-gray-200"}`}>
      <div className="mx-auto px-4 md:px-6 py-4">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
              <Image src="/images/logo.svg" alt="Logo" width={28} height={28} />
            </div>
            <span className="font-bold pl-1 xl:text-2xl tracking-tight flex text-foreground">
              NursePrep <span className="hidden xl:block md:ml-1">Pro</span>
            </span>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search data..."
                className="w-full bg-gray-100 border border-transparent focus:border-gray-300 focus:bg-white pl-11 py-3 rounded-2xl text-sm placeholder:text-gray-400 focus:outline-none transition-all"
              />
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
              {navLinks.map((link) => {
                const isActive = isActiveLink(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`transition-colors relative ${
                      isActive
                        ? "text-primary font-semibold"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {link.label}

                    {/* Active underline */}
                    {isActive && (
                      <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-primary rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Notification Bell */}
            <Link href="/admin/notifications" className="relative p-2 hover:bg-gray-100 rounded-xl transition-colors">
              <Bell size={22} className="text-gray-600" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </Link>

            {/* User Avatar Dropdown */}
            <div className="relative">
              <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 px-2 py-1 rounded-full hover:bg-gray-100 transition cursor-pointer"
              >
                {/* Avatar */}
                <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-gray-100 shadow-sm bg-gray-50 flex items-center justify-center">
                  {user?.avatar_url ? (
                    <img
                      src={user.avatar_url}
                      className="w-full h-full object-cover"
                      alt="profile"
                    />
                  ) : (
                    <div className="w-full h-full bg-primary flex items-center justify-center text-white font-bold text-sm">
                      {user?.fullName?.charAt(0) || "A"}
                    </div>
                  )}
                </div>

                <ChevronDown size={16} className={`text-gray-500 transition-transform ${open ? "rotate-180" : ""}`} />
              </button>

              {/* Dropdown */}
              {open && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
                  <div className="absolute right-0 mt-3 w-56 bg-white border border-gray-100 rounded-2xl shadow-xl z-20 overflow-hidden py-1 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-4 py-3 border-b border-gray-50 bg-gray-50/50">
                      <p className="text-sm font-bold text-gray-900 truncate">
                        {user?.fullName || "Admin User"}
                      </p>
                      <p className="text-[11px] text-gray-500 truncate mt-0.5">{user?.email}</p>
                    </div>

                    <div className="p-1">
                      <Link
                        href="/admin/profile"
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

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 bg-white border border-gray-200 rounded-2xl shadow-lg py-4 px-4">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = isActiveLink(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl font-medium transition-colors ${
                      isActive
                        ? "bg-primary text-white"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}