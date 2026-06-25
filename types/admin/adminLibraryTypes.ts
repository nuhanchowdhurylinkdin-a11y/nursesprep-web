export interface AdminLibraryCreatedBy {
  id: string;
  fullName: string;
  email: string;
  role: string;
  license_type?: string | null;
  avatar_url: string;
  is_2fa_enabled: boolean;
  lastActive: string;
  platform: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  isEmailVerified: boolean;
  lastLoginAt: string;
  lastLoginIp: string;
  fcm_token: string | null;
  practice_daily_goal: number;
}

export interface AdminLibraryCategory {
  id: string;
  category_name: string;
  created_at: string;
}

export interface AdminLibraryTopic {
  id: string;
  topic_name: string;
  created_at: string;
}

export interface AdminLibraryCurrentVersion {
  id: string;
  version_no: number;
  file_name: string;
  file_url: string;
  cloudinary_public_id: string;
  file_size_bytes: string;
  page_count: number;
  is_active_version: boolean;
  archived_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface AdminLibraryMaterial {
  id: string;
  title: string;
  description: string;
  license_type: "RN" | "LPN";
  category: AdminLibraryCategory | null;
  topic: AdminLibraryTopic | null;
  status: boolean;
  current_version: AdminLibraryCurrentVersion;
  created_by: AdminLibraryCreatedBy;
  created_at: string;
  updated_at: string;
  total_views: number;
}

export interface AdminLibraryVersion {
  id: string;
  version_no: number;
  file_name: string;
  file_url: string;
  cloudinary_public_id: string;
  file_size_bytes: string;
  page_count: number;
  is_active_version: boolean;
  uploaded_by: AdminLibraryCreatedBy;
  archived_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface AdminLibraryEngagement {
  total_downloads: number;
  total_views: number;
  top_interested_users: Array<{
    id: string;
    fullName: string;
    avatar_url: string | null;
    downloads?: number;
    views?: number;
    role?: string;
  }>;
}

export interface AdminLibraryMaterialDetail extends AdminLibraryMaterial {
  versions: AdminLibraryVersion[];
  engagement: AdminLibraryEngagement;
}

export interface AdminLibraryMeta {
  total: number;
  page: number;
  limit: number;
  last_page: number;
  has_next_page: boolean;
  has_prev_page: boolean;
}

export interface AdminLibraryResponse {
  success: boolean;
  message: string;
  data: AdminLibraryMaterial[];
  meta: AdminLibraryMeta;
}

export interface AdminLibraryOverviewCards {
  total_pdfs: number;
  rn_materials: number;
  lpn_materials: number;
  total_views: number;
  total_downloads: number;
}

export interface AdminLibraryOverviewCategory {
  category_id: string;
  category_name: string;
  total: string | number;
}

export interface AdminLibraryOverviewTopic {
  topic_id: string;
  topic_name: string;
  views: string | number;
}

export interface AdminLibraryOverviewData {
  cards: AdminLibraryOverviewCards;
  pdfs_per_category: AdminLibraryOverviewCategory[];
  most_viewed_topics: AdminLibraryOverviewTopic[];
}
