"use client";

import Link from "next/link";
import Button from "../ui/Button";
import Image from "next/image";
import { useState } from "react";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  console.log("Current pathname:", pathname);

  const menuLinks = [
    { href: "/", label: "Home" },
    { href: "/user", label: "Dashboard" },
    { href: "/user/practice", label: "Practice" },
    { href: "/user/library", label: "Library" },
    { href: "/pricing", label: "Pricing" },
    { href: "/user/profile", label: "Profile" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm overflow-x-hidden">
      <div className="md:max-w-[80vw] mx-auto px-4 md:px-6 py-4 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
            <Image src="/images/logo.svg" alt="Logo" width={28} height={28} />
          </div>
          <span className="font-bold pl-1 xl:text-2xl tracking-tight flex text-foreground">
            NursePrep <span className="hidden xl:block md:ml-1"> Pro</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden xl:flex items-center gap-6 flex-1 justify-end min-w-0">
          {/* Links */}
          <div className="flex items-center gap-8 text-sm  font-medium text-foreground flex-wrap pr-6">
            {menuLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative hover:text-primary transition-colors whitespace-nowrap ${pathname === link.href ? "text-primary transition-all border-b border-primary py-1  duration-1000 font-bold" : "text-foreground"}`}
              >
                {link.label}
                {/* Animated underline */}
                <span
                  className={`absolute left-0 bottom-0 h-0.5 rounded-md bg-primary transition-transform duration-500 origin-left
                 ${
                   pathname === link.href
                     ? "scale-x-100"
                     : "scale-x-0 group-hover:scale-x-100"
                 } w-full`}
                />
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
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 rounded-xl text-sm  xl:text-base font-bold flex items-center transition-all duration-300 py-3 whitespace-nowrap"
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Mobile Hamburger */}
        <div className="xl:hidden flex items-center gap-2 shrink-0">
          <button
            className="p-2 rounded-lg hover:bg-muted focus:outline-none "
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="h-7 w-7 text-primary" />
          </button>
        </div>
      </div>
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex">
          <div className="w-4/5 max-w-xs bg-white h-full shadow-lg p-6 flex flex-col gap-8 animate-slide-in-left">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
                  <Image
                    src="/images/logo.svg"
                    alt="Logo"
                    width={28}
                    height={28}
                  />
                </div>
                <span className="font-bold text-lg text-foreground">
                  NursePrep
                </span>
              </div>
              <button
                className="p-2 rounded-lg hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <svg
                  className="h-7 w-7 text-primary"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <nav className="flex flex-col gap-4 text-base font-medium">
              {menuLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`hover:text-primary transition-colors py-2 ${pathname === link.href ? "text-primary transition-all duration-150 font-bold" : "text-foreground"}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col gap-3 mt-auto">
              <Button
                variant="none"
                size="sm"
                href="/login"
                className="text-primary font-extrabold tracking-wide text-lg w-full justify-center "
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </Button>
              <Link
                href="/signup"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 rounded-xl text-base font-bold flex items-center transition-all duration-300 py-3 w-full justify-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </div>
          {/* Click outside to close */}
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}
    </nav>
  );
};

export default Navbar;
