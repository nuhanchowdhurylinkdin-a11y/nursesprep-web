import type { BlogCategory, BlogPost, BlogStatus } from "@/lib/Blogdata";
import type { BlogApiPost, BlogCategoryResponseItem, BlogDetailData, BlogListResponse, BlogPaginationMeta, NormalizedBlogPost } from "@/types/blog";

const STATUS_MAP: Record<string, BlogStatus> = {
  published: "Published",
  draft: "Draft",
  archived: "Archived",
};

const CATEGORY_FALLBACK: BlogCategory = "NCLEX Prep";

function formatDate(value?: string | null) {
  if (!value) return "Not published";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" }).format(date);
}

function stripHtml(value: string) {
  return value.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}

export function sanitizeBlogHtml(value: string) {
  return value
    .replace(/<(script|style|iframe|object|embed|form|meta|link)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<(script|style|iframe|object|embed|form|meta|link)\b[^>]*\/?\s*>/gi, "")
    .replace(/\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\s+(href|src)\s*=\s*(["'])\s*(javascript:|data:text\/html)[\s\S]*?\2/gi, "");
}

export function normalizeBlogPost(post: BlogApiPost): NormalizedBlogPost {
  const authorObject = typeof post.author === "object" && post.author ? post.author : null;
  const author = typeof post.author === "string"
    ? post.author
    : post.authorName ?? post.author_name ?? authorObject?.fullName ?? authorObject?.full_name ?? authorObject?.name ?? "Nurse Prep Team";
  const text = stripHtml(post.content ?? "");
  const tags = Array.isArray(post.tags)
    ? post.tags
    : typeof post.tags === "string"
      ? post.tags.split(",").map((tag) => tag.trim()).filter(Boolean)
      : [];
  const publishedDate = post.publishedAt ?? post.published_at ?? post.createdAt ?? post.created_at;
  const words = text.split(/\s+/).filter(Boolean).length;

  return {
    id: String(post.id),
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt?.trim() || (text.length > 165 ? `${text.slice(0, 162)}...` : text),
    content: post.content,
    category: post.category as BlogCategory || CATEGORY_FALLBACK,
    tags,
    author,
    authorRole: authorObject?.role ?? "Contributor",
    authorAvatar: authorObject?.avatarUrl ?? authorObject?.avatar_url ?? author.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase(),
    coverImage: post.featuredImageUrl ?? post.featured_image_url ?? post.featuredImage ?? post.featured_image ?? "",
    coverAlt: post.featuredImageAlt ?? post.featured_image_alt ?? post.title,
    publishedAt: formatDate(publishedDate),
    readTime: post.readTime ?? post.read_time ?? `${Math.max(1, Math.ceil(words / 200))} min read`,
    status: STATUS_MAP[String(post.status).toLowerCase()] ?? "Draft",
    views: post.views ?? post.viewCount ?? post.view_count ?? 0,
    isFeatured: post.isFeatured ?? post.is_featured ?? false,
  };
}

export function extractBlogDetail(data: BlogApiPost | BlogDetailData): BlogApiPost | null {
  if ("title" in data && typeof data.title === "string") return data as BlogApiPost;
  const detail = data as BlogDetailData;
  return detail.blog ?? detail.post ?? null;
}

export function toBlogFormData(values: import("@/types/blog").BlogFormValues) {
  const body = new FormData();
  body.append("title", values.title);
  body.append("content", values.content);
  body.append("category", values.category);
  body.append("excerpt", values.excerpt);
  body.append("tags", values.tags);
  body.append("featuredImageAlt", values.featuredImageAlt);
  body.append("isFeatured", String(values.isFeatured));
  body.append("status", values.status);
  if (values.featuredImage) body.append("featuredImage", values.featuredImage);
  return body;
}

export function isApiBlogPost(value: BlogPost | BlogApiPost): value is BlogApiPost {
  return typeof value.status === "string" && value.status === value.status.toLowerCase();
}

type UnknownRecord = Record<string, unknown>;

function asRecord(value: unknown): UnknownRecord {
  return value !== null && typeof value === "object" && !Array.isArray(value) ? value as UnknownRecord : {};
}

function firstArray(...values: unknown[]): unknown[] {
  return values.find(Array.isArray) as unknown[] | undefined ?? [];
}

function numberValue(value: unknown, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
}

export function normalizeBlogListResponse(response: unknown): BlogListResponse {
  const root = asRecord(response);
  const payload = root.data;
  const payloadRecord = asRecord(payload);
  const posts = firstArray(
    payload,
    payloadRecord.blogs,
    payloadRecord.posts,
    payloadRecord.items,
    payloadRecord.results,
    payloadRecord.data,
    root.blogs,
    root.posts,
    root.items,
  ) as BlogApiPost[];
  const metaRecord = asRecord(
    root.meta ?? root.pagination ?? payloadRecord.meta ?? payloadRecord.pagination,
  );
  const total = numberValue(metaRecord.total ?? payloadRecord.total ?? root.total, posts.length);
  const perPage = numberValue(metaRecord.per_page ?? metaRecord.perPage ?? metaRecord.limit ?? payloadRecord.limit, Math.max(posts.length, 1));
  const currentPage = numberValue(metaRecord.current_page ?? metaRecord.currentPage ?? metaRecord.page ?? payloadRecord.page, 1);
  const lastPage = numberValue(
    metaRecord.last_page ?? metaRecord.lastPage ?? metaRecord.totalPages ?? payloadRecord.totalPages,
    Math.max(1, Math.ceil(total / Math.max(perPage, 1))),
  );
  const meta: BlogPaginationMeta = {
    current_page: currentPage,
    last_page: lastPage,
    per_page: perPage,
    total,
  };

  return {
    success: typeof root.success === "boolean" ? root.success : true,
    message: typeof root.message === "string" ? root.message : "",
    data: posts,
    meta,
  };
}

export function normalizeBlogCategoryResponse(response: unknown) {
  const root = asRecord(response);
  const payload = root.data;
  const payloadRecord = asRecord(payload);
  const categories = firstArray(payload, payloadRecord.categories, payloadRecord.items, root.categories) as BlogCategoryResponseItem[];
  return {
    success: typeof root.success === "boolean" ? root.success : true,
    message: typeof root.message === "string" ? root.message : "",
    data: categories,
  };
}
