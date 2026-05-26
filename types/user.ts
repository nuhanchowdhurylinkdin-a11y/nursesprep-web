  export interface LicenseType {
  id: string;
  license_name: string;
  created_at: string;
}

export interface Plan {
  id: string;
  name: string;
  price: string;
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
  created_at: string;
  updated_at: string;
}

export interface Subscription {
  id: string;
  plan: Plan;
  status: "active" | "expired" | string;
  amount: string;
  start_date: string;
  expiry_date: string;
  is_active: boolean;
  stripe_payment_intent_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  fullName: string;
  email: string;

  role?: string;
  avatar_url?: string | null;
  is_2fa_enabled?: boolean;

  lastActive?: string;
  platform?: string;

  created_at?: string;
  updated_at?: string;
  deleted_at?: string | null;

  isEmailVerified?: boolean;

  lastLoginAt?: string;
  lastLoginIp?: string;

  fcm_token?: string | null;

  practice_daily_goal?: number;

  license_type?: LicenseType;

  subscriptions?: Subscription[];
}
