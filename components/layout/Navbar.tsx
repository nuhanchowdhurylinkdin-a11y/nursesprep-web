"use client";

import Link from "next/link";
import Button from "../ui/Button";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuLinks = [
    { href: "/", label: "Home" },
    { href: "/dashboard", label: "Dashboard" },
    { href: "/practice", label: "Practice" },
    { href: "/library", label: "Library" },
    { href: "/pricing", label: "Pricing" },
    { href: "/profile", label: "Profile" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm overflow-x-hidden">
      <div className="max-w-[80vw] mx-auto px-4 md:px-6 py-4 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
            <Image src="/images/logo.svg" alt="Logo" width={28} height={28} />
          </div>
          <span className="font-bold pl-1 xl:text-2xl tracking-tight flex text-foreground">
            NursePrep <span className="hidden xl:block"> Pro</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden xl:flex items-center gap-6 flex-1 justify-end min-w-0">
          {/* Links */}
          <div className="flex items-center gap-8 text-sm font-medium text-foreground flex-wrap pr-6">
            {menuLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-primary transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 shrink-0 ">
            <Button
              variant="none"
              size="sm"
              href="/login"
              className="text-primary font-extrabold tracking-wide text-lg"
            >
              Login
            </Button>

            <Link
              href="/signup"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 rounded-xl text-sm xl:text-base font-bold flex items-center transition-all duration-300 py-3 whitespace-nowrap"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Mobile Hamburger */}
        <div className="xl:hidden flex items-center gap-2 shrink-0">
          <button
            className="p-2 rounded-lg hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="h-7 w-7 text-primary" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
