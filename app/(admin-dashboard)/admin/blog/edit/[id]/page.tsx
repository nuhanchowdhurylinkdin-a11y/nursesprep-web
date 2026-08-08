"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import BlogPostForm from "@/components/admin/blog/BlogPostForm";
import { BLOG_POSTS, type BlogPost } from "@/lib/Blogdata";
import { getLocalBlogPosts } from "@/lib/blogClientStore";

export default function EditBlogPostPage() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<BlogPost | null>();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setPost(getLocalBlogPosts().find((item) => item.id === id) ?? BLOG_POSTS.find((item) => item.id === id) ?? null);
    });
    return () => cancelAnimationFrame(frame);
  }, [id]);

  if (post === undefined) return <p className="py-16 text-center text-sm text-slate-400">Loading post...</p>;
  if (post === null) return <div className="py-16 text-center"><h1 className="text-2xl font-bold text-slate-800">Post not found</h1><Link href="/admin/blog" className="mt-3 inline-block text-sm font-semibold text-primary">Back to blog</Link></div>;
  return <BlogPostForm initialPost={post} />;
}
