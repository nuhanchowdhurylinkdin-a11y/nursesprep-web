

// ─── Stats ─────────────────────────
export interface StudentStats {
  avg_time_to_pass: {
    days: number;
    minutes: number;
    trend_percent: number | null;
  };
  highest_scoring_topic: {
    name: string;
    score: number;
  };
  lowest_scoring_topic: {
    name: string;
    score: number;
  };
  success_rate: number;
  avg_accuracy: number;
  total_attempts: number;
}

// ─── Success Overview ──────────────
export interface LicenseStats {
  pass_rate: number;
  avg_score: number;
  attempts: number;
}

export interface SuccessChartItem {
  month: string;
  license_type: "RN" | "LPN";
  pass_rate: number;
  avg_score: number;
  attempts: number;
}

export interface SuccessOverview {
  rn: LicenseStats;
  lpn: LicenseStats;
  chart: SuccessChartItem[];
}

// ─── Category Weakness ─────────────
export interface WeakCategory {
  category: string;
  accuracy: number;
  attempts: number;
}

export interface CategoryWeakness {
  weakest_categories: WeakCategory[];
  note: string;
}

// ─── Recent Performance ────────────
export interface RecentPerformanceItem {
  cohort_name: string;
  type: "RN" | "LPN";
  students: number;
  avg_score: number;
  pass_rate: number;
  status: string;
  attempts: number;
}

export interface RecentPerformance {
  recent: RecentPerformanceItem[];
}