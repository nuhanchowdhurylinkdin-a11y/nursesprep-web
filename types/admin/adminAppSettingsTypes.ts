//App Settings 

export interface TrialManagement {
  trial_length_days: number;
}

export interface CurrencySettings {
  default_currency: string;
}

export interface FeatureToggles {
  maintenance_mode: boolean;
  enable_new_registrations: boolean;
  global_discount_banner: boolean;
}

export interface PricingPlanSnapshot {
  id: string;
  plan_name: string;
  price: number;
  billing_cycle: string;
  active_users: number;
  status: "active" | "inactive";
}

export interface AppSettingsData {
  trial_management: TrialManagement;
  currency_settings: CurrencySettings;
  feature_toggles: FeatureToggles;
  pricing_plan_snapshot: PricingPlanSnapshot[];
}


// Paginated Plans

export interface PaginationMeta {
  current_page: number;
  per_page: number;
  total_items: number;
  total_pages: number;
  has_next_page: boolean;
  has_prev_page: boolean;
}

export interface PricingPlanPaginatedResponse {
  success: boolean;
  message: string;
  data: PricingPlanSnapshot[];
  meta: PaginationMeta;
}


// Partial Updates (PATCH bodies)

export interface UpdateTrialPayload {
  trial_length_days: number;
}

export interface UpdateCurrencyPayload {
  default_currency: string;
}

export interface UpdateFeatureTogglesPayload {
  maintenance_mode?: boolean;
  enable_new_registrations?: boolean;
  global_discount_banner?: boolean;
}