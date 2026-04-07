// ── Admin User Management Types ─────────────────────────────────────

export interface AdminUserListItem {
  id: string;
  fullName: string;
  email: string;
  avatar_url: string | null;
  license_type: string;
  subscription_status: string;
  plan_name: string;
  platform: string;
  lastActive: string | null;
}

export interface AdminUserListResponse {
  current_page: number;
  per_page: number;
  total_items: number;
  total_pages: number;
  data: AdminUserListItem[];
}

export interface AdminUserPaymentStatus {
  last_payment: string;
  last_payment_date: string;
  next_billing_date: string;
  payment_method: string;
}

export interface AdminUserAccountDetails {
  license_type: string;
  platform: string;
  subscription_status: string;
}

export interface AdminUserProfile {
  id: string;
  fullName: string;
  email: string;
  avatar_url?: string | null;
  member_since: string;
  account_details: AdminUserAccountDetails;
  payment_status: AdminUserPaymentStatus;
}

export interface AdminUserExamHistoryItem {
  exam_name: string;
  date_taken: string;
  score: string;
  result: string;
  status: string;
  total_questions: number;
  correct_answers: number;
}

export interface AdminUserListQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  license?: string;
  subscription?: string;
  platform?: string;
  plan?: string;
}
