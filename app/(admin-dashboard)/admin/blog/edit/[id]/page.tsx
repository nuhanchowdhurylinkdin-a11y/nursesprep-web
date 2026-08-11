"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import BlogPostForm from "@/components/admin/blog/BlogPostForm";
import { useGetAdminBlogByIdQuery } from "@/redux/features/api/blog/blogApi";
import { extractBlogDetail, normalizeBlogPost } from "@/lib/blogApiMapper";

export default function EditBlogPostPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, isError } = useGetAdminBlogByIdQuery(id, { skip: !id });
  const apiPost = data?.data ? extractBlogDetail(data.data) : null;
  const post = apiPost ? normalizeBlogPost(apiPost) : null;

  if (isLoading) return <p className="py-16 text-center text-sm text-slate-400">Loading post...</p>;
  if (isError || !post) return <div className="py-16 text-center"><h1 className="text-2xl font-bold text-slate-800">Post not found</h1><Link href="/admin/blog" className="mt-3 inline-block text-sm font-semibold text-primary">Back to blog</Link></div>;
  return <BlogPostForm initialPost={post} />;
}
