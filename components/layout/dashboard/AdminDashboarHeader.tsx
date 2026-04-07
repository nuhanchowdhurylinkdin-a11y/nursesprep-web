"use client";

import React, { useState } from "react";
import { Bell, Search, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Dashboard", href: "/admin" },
  { label: "Users", href: "/admin/users" },
  { label: "Questions", href: "/admin/questions" },
  { label: "Exams", href: "/admin/exams" },
  { label: "Library", href: "/admin/library" },
  { label: "Report", href: "/admin/reports" },
  { label: "Subscriptions", href: "/admin/subscriptions" },
  { label: "Settings", href: "/admin/settings" },
];

export default function AdminDashboardHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className=" mx-auto px-4 md:px-6 py-4">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
            <Image src="/images/logo.svg" alt="Logo" width={28} height={28} />
          </div>
          <span className="font-bold pl-1 xl:text-2xl tracking-tight flex text-foreground">
            NursePrep <span className="hidden xl:block md:ml-1"> Pro</span>
          </span>
        </Link>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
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
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-600 hover:text-gray-900 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Notification Bell */}
            <button className="relative p-2 hover:bg-gray-100 rounded-xl transition-colors">
              <Bell size={22} className="text-gray-600" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>

            {/* User Avatar */}
            <div className="flex items-center gap-3">
           
              <div className="w-9 h-9 rounded-2xl overflow-hidden border-2 border-white shadow-sm">
                <Image
                  src="/avatars/admin.jpg"
                  alt="Admin"
                  width={36}
                  height={36}
                  className="object-cover"
                />
              </div>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 bg-white border border-gray-200 rounded-2xl shadow-lg py-4 px-4">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-xl transition-colors font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}