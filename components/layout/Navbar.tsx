"use client";

import React from "react";
import Link from "next/link";
import Button from "../ui/Button";


const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl md:max-w-[80w] mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-xl">N</span>
          </div>
          <span className="font-semibold text-2xl tracking-tight text-foreground">
            NursePrepPro
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground">
          <Link href="/dashboard" className="hover:text-primary transition-colors">
            Dashboard
          </Link>
          <Link href="/practice" className="hover:text-primary transition-colors">
            Practice
          </Link>
          <Link href="/library" className="hover:text-primary transition-colors">
            Library
          </Link>
          <Link href="/pricing" className="hover:text-primary transition-colors">
            Pricing
          </Link>
          <Link href="/profile" className="hover:text-primary transition-colors">
            Profile
          </Link>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          <Button 
            variant="none" 
            size="sm"
            href="/login"
            className="text-[#0F49BD] font-extrabold tracking-wide text-lg"
          >
            Login
          </Button>
          
          <Button 
            variant="primary" 
            size="sm"
            href="/signup"
          >
            Get Started
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;