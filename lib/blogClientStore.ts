import type { BlogPost } from "@/lib/Blogdata";

const STORAGE_KEY = "hyzee.admin.blog-posts";

export function getLocalBlogPosts(): BlogPost[] {
  if (typeof window === "undefined") return [];
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value ? (JSON.parse(value) as BlogPost[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalBlogPost(post: BlogPost) {
  const posts = getLocalBlogPosts();
  const existing = posts.findIndex((item) => item.id === post.id);
  const next = existing >= 0
    ? posts.map((item) => (item.id === post.id ? post : item))
    : [post, ...posts];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export function deleteLocalBlogPost(id: string) {
  const posts = getLocalBlogPosts().filter((item) => item.id !== id);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}
