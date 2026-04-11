export interface LegalContent {
  content: string;
  last_published_at: string | null;
  updated_at?: string;
}

export interface SystemHealth {
  web_application: {
    status: string;
    uptime: number;
    uptime_unit: string;
  };
  core_api_cluster: {
    status: string;
    latency: number;
    latency_unit: string;
  };
  main_database: {
    status: string;
    requests_per_sec: number;
    requests_unit: string;
  };
  stripe_webhooks: {
    status: string;
    sync_status: string;
    processing_state: string;
  };
}

export interface UpdateLegalPayload {
  content: string;
}

export type LegalType = 
  | "terms-of-service"
  | "privacy-policy";