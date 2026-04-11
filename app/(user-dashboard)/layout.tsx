import DashboardHeader from "@/components/layout/dashboard/DashboardHeader";
import DashboardSidebar from "@/components/layout/dashboard/DashboardSidebar";
import type { ReactNode } from "react";
import ProtectedRoute from "../auth/ProtectedRoute";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
   <ProtectedRoute allowedUserType="student">
      <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Fixed Sidebar */}
      <DashboardSidebar />

      {/* Main content area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Sticky Header */}
        <DashboardHeader />

        {/* Scrollable Page Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="px-4 py-6 md:px-6 lg:px-8">{children}</div>
        </main>
      </div>
    </div>
   </ProtectedRoute>
  );
}
