import type { BlogCategory, BlogPost } from "@/lib/Blogdata";

export type BlogApiStatus = "draft" | "published" | "archived";

export interface BlogApiAuthor {
  id?: string;
  fullName?: string;
  full_name?: string;
  name?: string;
  avatarUrl?: string | null;
  avatar_url?: string | null;
  role?: string;
}

export interface BlogApiPost {
  id: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  content: string;
  category: string;
  tags?: string[] | string | null;
  status: BlogApiStatus;
  author?: BlogApiAuthor | string | null;
  authorName?: string;
  author_name?: string;
  featuredImage?: string | null;
  featured_image?: string | null;
  featuredImageUrl?: string | null;
  featured_image_url?: string | null;
  featuredImageAlt?: string | null;
  featured_image_alt?: string | null;
  isFeatured?: boolean;
  is_featured?: boolean;
  views?: number;
  viewCount?: number;
  view_count?: number;
  publishedAt?: string | null;
  published_at?: string | null;
  createdAt?: string;
  created_at?: string;
  readTime?: string;
  read_time?: string;
}

export interface BlogPaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface BlogListResponse {
  success: boolean;
  message: string;
  data: BlogApiPost[];
  meta: BlogPaginationMeta;
}

export interface BlogDetailData {
  blog?: BlogApiPost;
  post?: BlogApiPost;
  relatedPosts?: BlogApiPost[];
  related_posts?: BlogApiPost[];
  [key: string]: unknown;
}

export interface BlogFormValues {
  title: string;
  content: string;
  category: BlogCategory;
  excerpt: string;
  tags: string;
  featuredImageAlt: string;
  isFeatured: boolean;
  status: BlogApiStatus;
  featuredImage?: File | null;
}

export interface BlogCategoryCount {
  category?: string;
  name?: string;
  count: number;
}

export type BlogCategoryResponseItem = BlogCategoryCount | string;

export type NormalizedBlogPost = BlogPost & { isFeatured: boolean };
