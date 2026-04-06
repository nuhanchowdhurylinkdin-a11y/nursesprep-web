export interface LibrarySavedTopics {
  total_bookmarked: number;
}

export interface LibraryCategory {
  id: string;
  name: string;
  total_materials: number;
}

export interface LibraryStudyGuide {
  id: string;
  title: string;
  description: string;
  item_type: string;
  badge_label: string;
  category: {
    id: string;
    name: string;
  };
  topic: {
    id: string;
    name: string;
  };
  file_name: string;
  file_url: string;
  page_count: number;
  estimated_read_minutes: number;
  is_saved: boolean;
  has_viewed: boolean;
  user_state: string;
  progress_percentage: number | null;
  thumbnail_url: string | null;
  updated_at: string;
}

export interface LibraryHomeData {
  saved_topics: LibrarySavedTopics;
  medical_categories: LibraryCategory[];
  study_guides: LibraryStudyGuide[];
}

export interface LibraryHomeResponse {
  success: boolean;
  message: string;
  data: LibraryHomeData;
}

export interface LibraryMaterialCategory {
  id: string;
  name: string;
}

export interface LibraryMaterialTopic {
  id: string;
  name: string;
}

export interface LibraryMaterial {
  id: string;
  title: string;
  description: string;
  item_type: string;
  badge_label: string;
  category: LibraryMaterialCategory;
  topic: LibraryMaterialTopic;
  file_name: string;
  file_url: string;
  page_count: number;
  estimated_read_minutes: number;
  is_saved: boolean;
  has_viewed: boolean;
  user_state: string;
  progress_percentage: number | null;
  thumbnail_url: string | null;
  updated_at: string;
}

export interface LibraryCategoryMaterialsResponse {
  success: boolean;
  message: string;
  data: LibraryMaterial[];
  meta: {
    total: number;
    page: number;
    limit: number;
    last_page: number;
    has_next_page: boolean;
    has_prev_page: boolean;
  };
}

export interface LibrarySavedMaterialResponse {
  id: string;
  title: string;
  description: string;
  item_type: string;
  badge_label: string;
  category: LibraryMaterialCategory;
  topic: LibraryMaterialTopic;
  file_name: string;
  file_url: string;
  page_count: number;
  estimated_read_minutes: number;
  is_saved: boolean;
  has_viewed: boolean;
  user_state: string;
  progress_percentage: number | null;
  thumbnail_url: string | null;
  updated_at: string;
}

export interface LibrarySavedMaterialsListResponse {
  success: boolean;
  message: string;
  data: LibrarySavedMaterialResponse[];
  meta: {
    total: number;
    page: number;
    limit: number;
    last_page: number;
    has_next_page: boolean;
    has_prev_page: boolean;
  };
}
