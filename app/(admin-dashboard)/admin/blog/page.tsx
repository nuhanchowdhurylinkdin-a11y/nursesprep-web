"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Plus, Search, Pencil, Trash2,
  Eye, Archive, MoreVertical,
  BookOpen, TrendingUp, FileText, Globe,
} from "lucide-react";
import { type BlogPost, type BlogStatus } from "@/lib/Blogdata";
import { Pagination } from "@/components/ui/Pagination";
import { useDeleteBlogMutation, useGetAdminBlogsQuery, useUpdateBlogMutation } from "@/redux/features/api/blog/blogApi";
import { normalizeBlogPost, toBlogFormData } from "@/lib/blogApiMapper";
import toast from "react-hot-toast";

const POSTS_PER_PAGE = 10;


// ─── Status badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: BlogStatus }) {
  const map = {
    Published: "bg-emerald-50 text-emerald-600 border-emerald-100",
    Draft: "bg-amber-50 text-amber-600 border-amber-100",
    Archived: "bg-slate-100 text-slate-500 border-slate-200",
  };
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${map[status]}`}>
      {status}
    </span>
  );
}

// ─── Category badge ───────────────────────────────────────────────────────────
function CategoryBadge({ cat }: { cat: string }) {
  const map: Record<string, string> = {
    "NCLEX Prep": "bg-blue-50 text-blue-600 border-blue-100",
    "Nursing Career": "bg-purple-50 text-purple-600 border-purple-100",
    "Study Tips": "bg-emerald-50 text-emerald-600 border-emerald-100",
    "Clinical Practice": "bg-rose-50 text-rose-500 border-rose-100",
  };
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${map[cat] ?? "bg-slate-100 text-slate-500"}`}>
      {cat}
    </span>
  );
}

// ─── Row action menu ──────────────────────────────────────────────────────────
function RowActions({ post, onDelete, onArchive }: { post: BlogPost; onDelete: (id: string) => void; onArchive: (post: BlogPost) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button onClick={() => setOpen((v) => !v)}
        className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-colors">
        <MoreVertical size={14} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-8 z-20 bg-white border border-slate-100 rounded-xl shadow-lg py-1 min-w-[140px]">
            <Link href={`/admin/blog/edit/${post.id}`}
              className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              onClick={() => setOpen(false)}>
              <Pencil size={12} className="text-slate-400" /> Edit Post
            </Link>
            <Link href={`/admin/blog/preview/${post.id}`}
              className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              onClick={() => setOpen(false)}>
              <Eye size={12} className="text-slate-400" /> Preview
            </Link>
            <button onClick={() => { onArchive(post); setOpen(false); }} className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors">
              <Archive size={12} className="text-slate-400" /> Archive
            </button>
            <div className="border-t border-slate-100 my-1" />
            <button onClick={() => { onDelete(post.id); setOpen(false); }}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-red-500 hover:bg-red-50 transition-colors">
              <Trash2 size={12} /> Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AdminBlogListPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | BlogStatus>("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useGetAdminBlogsQuery({
    page,
    limit: POSTS_PER_PAGE,
    search: search.trim() || undefined,
    status: statusFilter === "All" ? undefined : statusFilter.toLowerCase(),
    category: categoryFilter === "All" ? undefined : categoryFilter,
  });
  const [deleteBlog] = useDeleteBlogMutation();
  const [updateBlog] = useUpdateBlogMutation();
  const posts = useMemo(() => (data?.data ?? []).map(normalizeBlogPost), [data?.data]);
  const totalPages = Math.max(1, data?.meta?.last_page ?? 1);
  const totalPosts = data?.meta?.total ?? posts.length;
  const pageStart = (page - 1) * POSTS_PER_PAGE;

  async function handleDelete(id: string) {
    try {
      await deleteBlog(id).unwrap();
      toast.success("Blog deleted successfully.");
      if (posts.length === 1 && page > 1) setPage((current) => current - 1);
    } catch (error) {
      toast.error((error as { data?: { message?: string } })?.data?.message ?? "Failed to delete blog.");
    }
  }

  async function handleArchive(post: BlogPost) {
    try {
      const body = toBlogFormData({
        title: post.title,
        content: post.content,
        category: post.category,
        excerpt: post.excerpt,
        tags: post.tags.join(","),
        featuredImageAlt: post.coverAlt,
        isFeatured: Boolean((post as BlogPost & { isFeatured?: boolean }).isFeatured),
        status: "archived",
      });
      await updateBlog({ id: post.id, body }).unwrap();
      toast.success("Blog archived successfully.");
    } catch (error) {
      toast.error((error as { data?: { message?: string } })?.data?.message ?? "Failed to archive blog.");
    }
  }

  const published = posts.filter((p) => p.status === "Published").length;
  const drafts = posts.filter((p) => p.status === "Draft").length;
  const totalViews = posts.reduce((acc, p) => acc + p.views, 0);

  return (
    <div className="mx-auto flex flex-col gap-5 pb-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 md:text-3xl">Blog & Content</h1>
          <p className="text-sm text-slate-400 mt-0.5">Manage educational posts and nursing insights for the platform.</p>
        </div>
        <Link href="/admin/blog/create"
          className="flex items-center gap-2 bg-primary hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-sm">
          <Plus size={15} /> Create New Post
        </Link>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { icon: Globe, label: "Published", value: published, iconBg: "bg-emerald-50", iconColor: "text-emerald-600" },
          { icon: FileText, label: "Drafts", value: drafts, iconBg: "bg-amber-50", iconColor: "text-amber-500" },
          { icon: BookOpen, label: "Total Posts", value: totalPosts, iconBg: "bg-blue-50", iconColor: "text-blue-600" },
          { icon: TrendingUp, label: "Total Views", value: totalViews.toLocaleString(), iconBg: "bg-purple-50", iconColor: "text-purple-600" },
        ].map(({ icon: Icon, label, value, iconBg, iconColor }) => (
          <div key={label} className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-3.5 flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
              <Icon size={16} className={iconColor} />
            </div>
            <div>
              <p className="text-sm text-slate-400 font-medium">{label}</p>
              <p className="text-2xl font-bold text-slate-800">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-4 flex items-center gap-4 flex-wrap">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" placeholder="Search by title or author..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-8 pr-3 py-2 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-400 focus:bg-white transition-all" />
        </div>

        {/* Status filter pills */}
        <div className="flex items-center gap-1.5">
          {(["All", "Published", "Draft", "Archived"] as const).map((s) => (
            <button key={s} onClick={() => { setStatusFilter(s); setPage(1); }}
              className={`px-3 py-2 text-sm font-semibold rounded-xl capitalize transition-all
                ${statusFilter === s ? "bg-primary text-white shadow-sm" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>
              {s}
            </button>
          ))}
        </div>

        {/* Category dropdown */}
        <div className="relative">
          <select value={categoryFilter} onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }}
            className="appearance-none text-sm font-semibold text-slate-600 bg-white border border-slate-200 rounded-xl px-3 py-2 pr-7 focus:outline-none focus:border-blue-400 transition-all cursor-pointer">
            <option>All</option>
            {["NCLEX Prep", "Nursing Career", "Study Tips", "Clinical Practice"].map((c) => <option key={c}>{c}</option>)}
          </select>
          <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2">
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
        <div className="min-w-[1050px]">
        {/* Table header */}
        <div className="grid grid-cols-[2.5fr_1.2fr_1fr_1fr_1fr_1fr_auto] gap-3 px-5 py-3 border-b border-slate-100">
          {["Post Title", "Category", "Author", "Published", "Views", "Status", ""].map((h) => (
            <p key={h} className="text-xs font-bold text-[#4C669A] tracking-wider md:text-sm">{h}</p>
          ))}
        </div>

        {/* Rows */}
        <div className="divide-y divide-slate-50">
          {isLoading ? (
            <div className="px-5 py-10 text-center text-sm text-slate-400">Loading blogs...</div>
          ) : isError ? (
            <div className="px-5 py-10 text-center text-sm text-red-500">Failed to load blogs.</div>
          ) : posts.length === 0 ? (
            <div className="px-5 py-10 text-center text-sm text-slate-400">No posts match your filters.</div>
          ) : (
            posts.map((post) => (
              <div key={post.id} className="grid grid-cols-[2.5fr_1.2fr_1fr_1fr_1fr_1fr_auto] gap-3 items-center px-5 py-4 hover:bg-slate-50/60 transition-colors">
                {/* Title + excerpt */}
                <div className="min-w-0">
                  <Link href={`/admin/blog/edit/${post.id}`}
                    className="block line-clamp-1 text-sm font-bold text-slate-800 transition-colors hover:text-primary md:text-base">
                    {post.title}
                  </Link>
                  <p className="mt-0.5 line-clamp-1 text-sm text-slate-400">{post.excerpt}</p>
                </div>
                <CategoryBadge cat={post.category} />
                <span className="truncate text-sm text-slate-600">{post.author}</span>
                <span className="text-sm text-blue-500 font-medium">{post.publishedAt}</span>
                <span className="text-sm text-slate-600">{post.views.toLocaleString()}</span>
                <StatusBadge status={post.status} />
                <div className="flex items-center gap-1">
                  <Link href={`/admin/blog/edit/${post.id}`}
                    className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-blue-50 flex items-center justify-center text-slate-500 hover:text-blue-600 transition-all">
                    <Pencil size={12} />
                  </Link>
                  <RowActions post={post} onDelete={handleDelete} onArchive={handleArchive} />
                </div>
              </div>
            ))
          )}
        </div>
        </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 flex-wrap gap-3">
          <p className="text-xs text-slate-400">
            {totalPosts === 0 ? "Showing 0 posts" : `Showing ${pageStart + 1} to ${Math.min(pageStart + posts.length, totalPosts)} of ${totalPosts} posts`}
          </p>
          <Pagination current={page} total={totalPages} onChange={setPage} />
        </div>
      </div>
    </div>
  );
}
