"use client";

import Link from "next/link";
import Button from "../ui/Button";
import Image from "next/image";
import { useState } from "react";
import {
  Menu,
  LogOut,
  User as UserIcon,
  ChevronDown,
  LayoutDashboard,
  X,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useGetProfileQuery } from "@/redux/features/api/auth/authApi";
import { useAppDispatch } from "@/redux/store/hooks";
import { clearAuth } from "@/redux/features/slice/authSlice";
import { deleteCookie } from "@/utils/cookie";
import { baseApi } from "@/redux/features/api/baseApi";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { data: profileResponse, isLoading } = useGetProfileQuery();
  const user = profileResponse?.data;
  const isLoggedIn = !!user && profileResponse.success;

  const handleLogout = () => {
    dispatch(clearAuth());
    dispatch(baseApi.util.resetApiState());
    deleteCookie("accessToken");
    deleteCookie("refreshToken");
    setOpen(false);
    setMobileMenuOpen(false);
    router.push("/login");
  };

  const dashboardHref = user?.role === "super_admin" ? "/admin" : "/user";

  const menuLinks = isLoggedIn
    ? [
        { href: "/", label: "Home" },
        { href: dashboardHref, label: "Dashboard" },
        { href: "/user/practice", label: "Practice" },
        { href: "/user/library", label: "Library" },
        { href: "/pricing", label: "Pricing" },
      ]
    : [
        { href: "/", label: "Home" },
        { href: "/user/practice", label: "Practice" },
        { href: "/user/library", label: "Library" },
        { href: "/pricing", label: "Pricing" },
      ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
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
          <div className="flex items-center gap-8 text-sm font-medium text-foreground flex-wrap pr-6">
            {menuLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative hover:text-primary transition-colors whitespace-nowrap ${
                  pathname === link.href
                    ? "text-primary font-bold"
                    : "text-foreground"
                }`}
              >
                {link.label}
                {pathname === link.href && (
                  <span className="absolute -bottom-1.5 left-0 w-full h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 shrink-0">
            {isLoading ? (
              <div className="w-10 h-10 rounded-full bg-gray-100 animate-pulse" />
            ) : isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setOpen(!open)}
                  className="flex items-center gap-3 px-3 py-1.5 rounded-xl hover:bg-gray-100 transition cursor-pointer border border-transparent hover:border-gray-200"
                >
                  <div className="hidden lg:flex flex-col items-end text-right">
                    <p className="text-xs font-bold text-gray-900 leading-tight">
                      {user?.fullName?.split(" ")[0]}
                    </p>
                    <p className="text-[10px] text-gray-500 leading-tight">
                      {user?.role === "super_admin" ? "Admin" : "Student"}
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-gray-100 shadow-sm bg-gray-50 flex items-center justify-center">
                    {user?.avatar_url ? (
                      <Image
                        src={user.avatar_url}
                        width={36}
                        height={36}
                        className="w-full h-full object-cover"
                        alt="profile"
                      />
                    ) : (
                      <div className="w-full h-full bg-primary flex items-center justify-center text-white font-bold text-sm">
                        {user?.fullName?.charAt(0) || "U"}
                      </div>
                    )}
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-gray-500 transition-transform ${
                      open ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {open && (
                  <>
                    <div
                      className="fixed inset-0 z-[60]"
                      onClick={() => setOpen(false)}
                    />
                    <div className="absolute right-0 mt-3 w-64 bg-white border border-gray-100 rounded-2xl shadow-2xl z-[70] overflow-hidden py-1 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="px-4 py-3 border-b border-gray-50 bg-gray-50/50">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 rounded-full overflow-hidden bg-primary/10 flex items-center justify-center">
                            {user?.avatar_url ? (
                              <Image
                                src={user.avatar_url}
                                width={40}
                                height={40}
                                alt="avatar"
                              />
                            ) : (
                              <span className="text-primary font-bold">
                                {user?.fullName?.charAt(0)}
                              </span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-gray-900 truncate">
                              {user?.fullName}
                            </p>
                            <p className="text-[11px] text-gray-500 truncate">
                              {user?.email}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded-full bg-primary/10 text-[9px] font-bold text-primary uppercase tracking-wider">
                            {user?.role?.replace("_", " ")}
                          </span>
                        </div>
                      </div>

                      <div className="p-1">
                        <Link
                          href={dashboardHref}
                          className="flex items-center gap-2.5 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-colors"
                          onClick={() => setOpen(false)}
                        >
                          <LayoutDashboard size={16} className="text-gray-400" />
                          <span>Dashboard ({dashboardHref})</span>
                        </Link>
                        <Link
                          href={
                                user?.role === "super_admin"
                                  ? "/admin/profile"
                                  : "/user/profile"
                          }
                          className="flex items-center gap-2.5 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-colors"
                          onClick={() => setOpen(false)}
                        >
                          <UserIcon size={16} className="text-gray-400" />
                          Profile Settings
                        </Link>

                        <div className="my-1 border-t border-gray-50" />

                        <button
                          className="flex items-center gap-2.5 w-full text-left px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-xl transition-colors font-medium"
                          onClick={handleLogout}
                        >
                          <LogOut size={16} />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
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
              </>
            )}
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
        <div className="fixed inset-0 z-[100] bg-black/40 flex">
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
                className="p-2 rounded-lg hover:bg-muted focus:outline-none"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-7 w-7 text-primary" />
              </button>
            </div>

            {isLoggedIn && (
              <div className="flex items-center gap-3 px-2 py-3 border-b border-gray-100">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary bg-gray-50 flex items-center justify-center">
                  {user?.avatar_url ? (
                    <Image
                      src={user.avatar_url}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                      alt="profile"
                    />
                  ) : (
                    <div className="w-full h-full bg-primary flex items-center justify-center text-white font-bold text-lg">
                      {user?.fullName?.charAt(0) || "U"}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-900 truncate">
                    {user?.fullName || "User"}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {user?.email}
                  </p>
                  <p className="text-[10px] text-primary font-bold uppercase mt-0.5">
                    {user?.role?.replace("_", " ")}
                  </p>
                </div>
              </div>
            )}

            <nav className="flex flex-col gap-4 text-base font-medium">
              {menuLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`hover:text-primary transition-colors py-2 ${
                    pathname === link.href
                      ? "text-primary font-bold"
                      : "text-foreground"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              {isLoggedIn && (
                <>
                  <Link
                    href={dashboardHref}
                    className="flex items-center gap-2 py-2 hover:text-primary transition-colors text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <LayoutDashboard size={20} />
                    <span>Dashboard ({dashboardHref})</span>
                  </Link>
                  <Link
                    href={
                      user?.role === "super_admin"
                        ? "/admin/profile"
                        : "/user/profile"
                    }
                    className="flex items-center gap-2 py-2 hover:text-primary transition-colors text-foreground"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <UserIcon size={20} />
                    Profile Settings
                  </Link>
                </>
              )}
            </nav>

            <div className="flex flex-col gap-3 mt-auto">
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 bg-red-50 text-red-500 hover:bg-red-100 px-4 rounded-xl font-bold py-3 transition-colors"
                >
                  <LogOut size={20} />
                  Sign Out
                </button>
              ) : (
                <>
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
                </>
              )}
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

