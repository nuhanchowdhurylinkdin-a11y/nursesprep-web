export interface MetricItem {
  value: number;
  change: number;
}

export interface RevenueTrend {
  month: string;
  annual_revenue: number;
  monthly_revenue: number;
}

export interface DashboardMetrics {
  total_mrr: MetricItem;
  active_subscribers: MetricItem;
  annual_run_rate: MetricItem;
  avg_revenue_per_user: MetricItem;
  trial_to_paid_conversion: MetricItem;
  monthly_churn_rate: MetricItem;
  revenue_trends: RevenueTrend[];
}


export interface MonthlyBreakdownItem {
  month: string;
  new_subs: number;
  renewals: number;
  cancellations: number;
  net_revenue: number;
}


export interface SubscriptionPlan {
  id: string;
  name: string;
  price: string;
  plan_type:
    | "free"
    | "trial"
    | "weekly"
    | "quarterly"
    | "half_yearly"
    | "annual"
    | "lifetime";
  duration_days: number;
  unlimited_practice_questions: boolean;
  mock_exams_simulator: boolean;
  full_study_library_access: boolean;
  performance_analytics: boolean;
  description: string;
  discount_badge_text: string;
  stripe_price_id: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}


export interface CreatePlanPayload {
  name: string;
  price: number;
  plan_type: string;
  duration_days: number;
  unlimited_practice_questions: boolean;
  mock_exams_simulator: boolean;
  full_study_library_access: boolean;
  performance_analytics: boolean;
  description: string;
  discount_badge_text: string;
  stripe_price_id: string;
  is_active: boolean;
}

export interface SubscriberUser {
  id: string;
  fullName: string;
  email: string;
  avatar_url: string;
}

export interface SubscriberListItem {
  id: string;
  user: SubscriberUser;
  plan_type: string;
  plan_name: string;
  status: string;
  amount: number;
  start_date: string;
  renewal_date: string;
  stripe_payment_intent_id: string | null;
  created_at: string;
}

export interface SubscriberSummary {
  active_mrr: number;
  growth: number;
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  total_pages: number;
}

export interface SubscriberManagementData {
  subscribers: SubscriberListItem[];
  summary: SubscriberSummary;
  pagination: PaginationInfo;
}

export interface SubscriberManagementParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  plan_type?: string;
}