"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Mail } from "lucide-react";
import {
  BLOG_POSTS,
  CATEGORY_COLORS,
  RELATED_ARTICLES,
  type BlogPost,
} from "@/lib/Blogdata";
import { getLocalBlogPosts } from "@/lib/blogClientStore";
import Footer from "@/components/layout/Footer";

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

function renderInlineFormatting(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return <span key={index}>{part}</span>;
  });
}

function BlogContent({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = () => {
    if (!listItems.length) return;
    blocks.push(
      <ul key={`list-${blocks.length}`} className="mb-7 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700">
        {listItems.map((item, index) => (
          <li key={index}>{renderInlineFormatting(item)}</li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      return;
    }
    if (line.startsWith("- ")) {
      listItems.push(line.slice(2));
      return;
    }
    flushList();
    if (line.startsWith("## ")) {
      blocks.push(
        <h2 key={`h2-${index}`} className="mb-3 mt-8 text-2xl font-bold leading-tight text-slate-950">
          {line.slice(3)}
        </h2>
      );
      return;
    }
    if (line.startsWith("> ")) {
      blocks.push(
        <blockquote key={`quote-${index}`} className="my-7 border-l-4 border-primary pl-5 text-base italic leading-relaxed text-slate-600">
          {line.slice(2).replace(/^"|"$/g, "")}
        </blockquote>
      );
      return;
    }
    blocks.push(
      <p key={`p-${index}`} className="mb-5 text-base leading-relaxed text-slate-700">
        {renderInlineFormatting(line)}
      </p>
    );
  });

  flushList();
  return <>{blocks}</>;
}

function BlogArticle({ post }: { post: BlogPost }) {
  return (
    <main className="min-h-screen bg-zinc-50 pt-12 md:pt-16">
      <div className="mx-auto w-full max-w-7xl px-6 lg:max-w-[80vw]">
      <article className="mx-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-white shadow-sm">
        <div className="relative h-[300px] overflow-hidden md:h-[440px]">
          <img src={post.coverImage} alt={post.coverAlt} className="h-full w-full object-cover" />
          <span className={`absolute left-5 top-5 rounded-lg px-3 py-1.5 text-xs font-bold uppercase tracking-wide ${CATEGORY_COLORS[post.category]}`}>
            {post.category}
          </span>
        </div>

        <div className="px-6 pb-12 pt-7 md:px-10 md:pt-10">
          <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight text-slate-950 md:text-4xl xl:text-5xl">
            {post.title}
          </h1>

          <div className="mt-5 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-blue-100 text-xs font-bold text-blue-800">
              {initials(post.author)}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">{post.author}</p>
              <p className="mt-0.5 text-xs text-slate-500">
                {post.authorRole} • Published {post.publishedAt} • {post.readTime}
              </p>
            </div>
          </div>

          <div className="my-6 border-t border-slate-200" />

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_250px]">
            <section>
              <BlogContent content={post.content} />
            </section>

            <aside className="space-y-5">
              <div className="rounded-2xl bg-[#f0efff] p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                  <Mail size={17} className="text-[#123b88]" />
                  Stay Updated
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Get the latest NCLEX tips and clinical practice updates delivered to your inbox.
                </p>
                <input
                  type="email"
                  placeholder="Email address"
                  className="mt-4 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-primary"
                />
                <button type="button" className="mt-2 h-10 w-full rounded-xl bg-primary text-sm font-semibold text-white hover:bg-primary/90">
                  Subscribe
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <h3 className="border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800">
                  Related Articles
                </h3>
                <div className="divide-y divide-slate-200">
                  {RELATED_ARTICLES.map((article) => (
                    <div key={article.title} className="px-4 py-3">
                      <p className="text-sm font-semibold leading-5 text-slate-800">{article.title}</p>
                      <p className="mt-1 text-xs text-slate-400">{article.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
      </div>
      <div className="mt-16"><Footer /></div>
    </main>
  );
}

export default function BlogDetailsPage() {
  const params = useParams<{ slug: string }>();
  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug;
  const [post, setPost] = useState<BlogPost | null>();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const selectedPost = [...getLocalBlogPosts(), ...BLOG_POSTS].find(
        (item) => item.slug === slug && item.status === "Published"
      );
      setPost(selectedPost ?? null);
    });
    return () => cancelAnimationFrame(frame);
  }, [slug]);

  if (post === undefined) {
    return <main className="min-h-screen bg-[#f7f8fb] py-20 text-center text-sm text-slate-500">Loading article...</main>;
  }

  if (!post) {
    return (
      <main className="min-h-screen bg-zinc-50 px-6 py-20">
        <div className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">Blog post not found</h1>
          <p className="mt-3 text-sm text-slate-500">
            The article may have been removed, archived, or the URL is incorrect.
          </p>
          <Link href="/blog" className="mt-6 inline-flex bg-[#0b50be] px-5 py-2.5 text-sm font-semibold text-white">
            Back to Blog
          </Link>
        </div>
      </main>
    );
  }

  return <BlogArticle post={post} />;
}
