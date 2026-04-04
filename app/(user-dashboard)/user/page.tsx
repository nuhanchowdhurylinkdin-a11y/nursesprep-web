"use client";

import { useState } from "react";
import PerformanceSummary from "@/components/user/dashboard/Performancesummary";
import ProgressSection from "@/components/user/dashboard/ProgressSection";
import UserBottomSection from "@/components/user/dashboard/UserBottomSection";

export default function DashboardLeftPanel() {
  const [chartTab, setChartTab] = useState<"week" | "month">("week");

  return (
    <div className="flex flex-col gap-5">
      <PerformanceSummary />

      {/* ── Today's Progress ──────────────────────────────── */}
      <ProgressSection chartTab={chartTab} setChartTab={setChartTab} />

      {/* ── Performance & Bottom Section ─────────────────────────────── */}
      <UserBottomSection />
    </div>
  );
}
