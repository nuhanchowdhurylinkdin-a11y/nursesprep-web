"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { BLOG_CATEGORIES, BLOG_POSTS, type BlogCategory, type BlogPost } from "@/lib/Blogdata";
import { getLocalBlogPosts } from "@/lib/blogClientStore";
import Footer from "@/components/layout/Footer";

const POSTS_PER_PAGE = 3;

const categoryBadge: Record<BlogCategory, string> = {
  "NCLEX Prep": "bg-emerald-100 text-emerald-700",
  "Study Tips": "bg-blue-100 text-blue-700",
  "Nursing Career": "bg-orange-100 text-orange-700",
  "Clinical Practice": "bg-teal-100 text-teal-700",
};

function initials(name: string) {
  return name
    .replace(/Dr\./g, "")
    .replace(/,.*$/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function BlogLandingPage() {
  const [activeCategory, setActiveCategory] = useState<"All Posts" | BlogCategory>("All Posts");
  const [page, setPage] = useState(1);
  const [posts, setPosts] = useState<BlogPost[]>(BLOG_POSTS);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const localPosts = getLocalBlogPosts();
      const localIds = new Set(localPosts.map((post) => post.id));
      setPosts([...localPosts, ...BLOG_POSTS.filter((post) => !localIds.has(post.id))]);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const publishedPosts = useMemo(
    () => posts.filter((post) => post.status === "Published"),
    [posts]
  );

  const filteredPosts = useMemo(() => {
    if (activeCategory === "All Posts") return publishedPosts;
    return publishedPosts.filter((post) => post.category === activeCategory);
  }, [activeCategory, publishedPosts]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const visiblePosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  const changeCategory = (category: "All Posts" | BlogCategory) => {
    setActiveCategory(category);
    setPage(1);
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <main className="min-h-screen bg-zinc-50 pt-12 md:pt-16">
      <div className="mx-auto w-full max-w-7xl px-6 lg:max-w-[80vw]">
        <section className="overflow-hidden rounded-3xl border border-border bg-white shadow-sm">
          <div className="grid min-h-[320px] items-center gap-8 p-7 md:grid-cols-[1.35fr_.95fr] md:p-10">
            <div>
              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-normal text-foreground xl:text-6xl">
                Nursing Education &amp; Insights
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Stay updated with the latest strategies for NCLEX success, clinical best
                practices, and career advancement tips for modern nursing professionals.
                Expert-curated content to support your journey.
              </p>
              <button className="mt-8 rounded-xl bg-primary px-7 py-3 text-sm font-semibold text-white transition hover:bg-primary/90">
                Subscribe
              </button>
            </div>

            <div className="relative flex min-h-[260px] items-center overflow-hidden rounded-2xl bg-[#edf5ff]">
              <div className="relative z-10 w-[43%] pl-5 md:pl-7">
                <p className="text-xl font-bold leading-6 text-slate-900 md:text-2xl">
                  NursePrep Pro<br />Blog List
                </p>
              </div>
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&q=85"
                alt="Nursing education and digital healthcare learning"
                className="absolute right-0 h-full w-[63%] object-cover opacity-90"
              />
              <div className="absolute inset-y-0 left-[37%] w-28 bg-gradient-to-r from-[#edf5ff] to-transparent" />
            </div>
          </div>
        </section>

        <section className="mt-10 flex flex-wrap items-center gap-2.5">
          <span className="mr-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            Categories:
          </span>
          {(["All Posts", ...BLOG_CATEGORIES] as const).map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => changeCategory(category)}
                className={`rounded-xl border px-5 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "border-indigo-100 bg-indigo-100 text-slate-800"
                    : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:text-blue-700"
                }`}
              >
                {category}
              </button>
            );
          })}
        </section>

        <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visiblePosts.map((post) => (
            <article
              key={post.id}
              className="overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="relative h-[205px] overflow-hidden bg-slate-100">
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt}
                    className="h-full w-full object-cover transition duration-300 hover:scale-[1.02]"
                  />
                  <span
                    className={`absolute left-4 top-4 px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${categoryBadge[post.category]}`}
                  >
                    {post.category}
                  </span>
                </div>
              </Link>

              <div className="p-7">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-2">
                    <CalendarDays size={14} />
                    {post.publishedAt}
                  </span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                <Link href={`/blog/${post.slug}`}>
                  <h2 className="mt-4 min-h-[62px] text-2xl font-bold leading-tight text-slate-950 transition hover:text-primary">
                    {post.title}
                  </h2>
                </Link>

                <p className="mt-4 min-h-[72px] text-base leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>

                <div className="mt-4 border-t border-slate-200 pt-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[10px] font-bold text-slate-700">
                        {initials(post.author)}
                      </div>
                      <span className="truncate text-xs font-medium text-slate-700">
                        {post.author}
                      </span>
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="flex shrink-0 items-center gap-2 text-xs font-bold text-[#063d8f] transition hover:text-blue-600"
                    >
                      Read More <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>

        {visiblePosts.length === 0 && (
          <div className="mt-8 rounded-xl border border-slate-200 bg-white py-16 text-center text-sm text-slate-500">
            No published posts found in this category.
          </div>
        )}

        {filteredPosts.length > 0 && (
          <nav className="mt-12 flex items-center justify-center gap-2 pb-16" aria-label="Blog pagination">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>

            {pageNumbers.slice(0, 3).map((number) => (
              <button
                type="button"
                key={number}
                onClick={() => setPage(number)}
                className={`h-10 min-w-10 rounded-xl px-3 text-sm font-semibold ${
                  safePage === number
                    ? "bg-[#063d8f] text-white"
                    : "border border-slate-200 bg-white text-slate-600"
                }`}
              >
                {number}
              </button>
            ))}

            {totalPages > 4 && <span className="px-1 text-sm text-slate-500">...</span>}

            {totalPages > 3 && (
              <button
                type="button"
                onClick={() => setPage(totalPages)}
                className={`h-10 min-w-10 rounded-xl px-3 text-sm font-semibold ${
                  safePage === totalPages
                    ? "bg-[#063d8f] text-white"
                    : "border border-slate-200 bg-white text-slate-600"
                }`}
              >
                {totalPages}
              </button>
            )}

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </nav>
        )}
      </div>
      <Footer />
    </main>
  );
}
