"use client"

import AdminDashboardHeader from "@/components/layout/dashboard/AdminDashboarHeader";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import ProtectedRoute from "../auth/ProtectedRoute";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {

  const pathname = usePathname();
  const isBillingPage = pathname.startsWith("/admin/billing");

  return (
    <ProtectedRoute allowedUserType="super_admin">
     <div className="flex h-screen bg-slate-50 overflow-hidden">

      {/* Main content area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Sticky Header */}
        <AdminDashboardHeader isBillingPage={isBillingPage} />

        {/* Scrollable Page Content */}
        <main className="flex-1 overflow-y-auto">
          <div className={`${isBillingPage ? "" : "px-4 py-6 md:px-6 lg:px-8"}`}>{children}</div>
        </main>
      </div>
    </div>
    </ProtectedRoute>
  );
}
