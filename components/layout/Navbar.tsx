"use client";

import Link from "next/link";
import Button from "../ui/Button";
import Image from "next/image";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl md:max-w-[80vw] mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-xl">
              <Image src="/images/logo.svg" alt="Logo" width={28} height={28} />
            </span>
          </div>
          <span className="font-bold pl-1 md:text-2xl tracking-tight flex text-foreground">
            NursePrep <span className="hidden md:block"> Pro</span>
          </span>
        </div>

        <div className="flex items-center gap-12  md:w-1/2 justify-between ">
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10 text-sm font-medium text-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <Link
              href="/dashboard"
              className="hover:text-primary transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/practice"
              className="hover:text-primary transition-colors"
            >
              Practice
            </Link>
            <Link
              href="/library"
              className="hover:text-primary transition-colors"
            >
              Library
            </Link>
            <Link
              href="/pricing"
              className="hover:text-primary transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="/profile"
              className="hover:text-primary transition-colors"
            >
              Profile
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
            <Button
              variant="none"
              size="sm"
              href="/login"
              className="text-primary font-extrabold tracking-wide text-lg "
            >
              Login
            </Button>
            <Link
              href="/signup"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 relative rounded-xl text-sm md:text-base font-bold flex items-center transition-all duration-300 py-3"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
