"use client";

import { ReactNode, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Mail, Pencil } from "lucide-react";
import {
  BLOG_POSTS,
  CATEGORY_COLORS,
  RELATED_ARTICLES,
  type BlogPost,
} from "@/lib/Blogdata";
import { getLocalBlogPosts } from "@/lib/blogClientStore";

function normalizeImageUrl(value: string) {
  if (!value) return "";
  const markdownMatch = value.match(/^\[(https?:\/\/[^\]]+)\]\((https?:\/\/[^)]+)\)$/);
  if (markdownMatch) return markdownMatch[2].replace(/\\&/g, "&");
  return value.replace(/\\&/g, "&");
}

function InlineText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|<u>.*?<\/u>|\[[^\]]+\]\([^)]+\))/g);

  return (
    <>
      {parts.map((part, index): ReactNode => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("<u>") && part.endsWith("</u>")) {
          return <u key={index}>{part.slice(3, -4)}</u>;
        }
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          return (
            <a key={index} href={link[2]} target="_blank" rel="noreferrer" className="font-medium text-blue-700 underline underline-offset-2">
              {link[1]}
            </a>
          );
        }
        return part;
      })}
    </>
  );
}

function MarkdownContent({ value }: { value: string }) {
  const blocks = useMemo(() => {
    const lines = value.split("\n");
    const result: ReactNode[] = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i].trim();
      if (!line) {
        i += 1;
        continue;
      }

      if (line.startsWith("## ")) {
        result.push(
          <h2 key={`h2-${i}`} className="mt-7 text-[22px] font-bold leading-tight text-slate-950">
            <InlineText text={line.slice(3)} />
          </h2>
        );
        i += 1;
        continue;
      }

      if (line.startsWith("# ")) {
        result.push(
          <h1 key={`h1-${i}`} className="mt-7 text-2xl font-bold leading-tight text-slate-950">
            <InlineText text={line.slice(2)} />
          </h1>
        );
        i += 1;
        continue;
      }

      if (line.startsWith("> ")) {
        result.push(
          <blockquote key={`quote-${i}`} className="my-6 border-l-4 border-blue-700 pl-4 text-[15px] italic leading-7 text-slate-600">
            <InlineText text={line.slice(2).replace(/^"|"$/g, "")} />
          </blockquote>
        );
        i += 1;
        continue;
      }

      if (line.startsWith("- ")) {
        const items: string[] = [];
        while (i < lines.length && lines[i].trim().startsWith("- ")) {
          items.push(lines[i].trim().slice(2));
          i += 1;
        }
        result.push(
          <ul key={`ul-${i}`} className="my-4 list-disc space-y-2 pl-6 text-[15px] leading-6 text-slate-700">
            {items.map((item, index) => (
              <li key={index}><InlineText text={item} /></li>
            ))}
          </ul>
        );
        continue;
      }

      if (/^\d+\.\s/.test(line)) {
        const items: string[] = [];
        while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
          items.push(lines[i].trim().replace(/^\d+\.\s/, ""));
          i += 1;
        }
        result.push(
          <ol key={`ol-${i}`} className="my-4 list-decimal space-y-2 pl-6 text-[15px] leading-6 text-slate-700">
            {items.map((item, index) => (
              <li key={index}><InlineText text={item} /></li>
            ))}
          </ol>
        );
        continue;
      }

      result.push(
        <p key={`p-${i}`} className="mt-4 text-[15px] leading-7 text-slate-700">
          <InlineText text={line} />
        </p>
      );
      i += 1;
    }

    return result;
  }, [value]);

  return <div>{blocks}</div>;
}

function AuthorAvatar({ post }: { post: BlogPost }) {
  const avatar = normalizeImageUrl(post.authorAvatar);
  const isImage = avatar.startsWith("http") || avatar.startsWith("data:image");

  if (isImage) {
    return <img src={avatar} alt={post.author} className="h-10 w-10 rounded-full object-cover" />;
  }

  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-white">
      {post.authorAvatar || post.author.slice(0, 2).toUpperCase()}
    </div>
  );
}

export default function BlogPreviewPage() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const local = getLocalBlogPosts();
      const found = local.find((item) => item.slug === slug) || BLOG_POSTS.find((item) => item.slug === slug) || null;
      setPost(found);
      setReady(true);
    });
    return () => cancelAnimationFrame(frame);
  }, [slug]);

  if (!ready) {
    return <div className="mx-auto max-w-5xl px-6 py-16 text-sm text-slate-500">Loading article...</div>;
  }

  if (!post) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="text-2xl font-bold text-slate-900">Post not found</h1>
        <Link href="/admin/blog" className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
          Back to Blog & Content
        </Link>
      </div>
    );
  }

  const coverImage = normalizeImageUrl(post.coverImage);

  return (
    <main className="min-h-screen bg-slate-50 pb-8">
      <div className="mx-auto mb-4 flex max-w-[920px] items-center justify-between gap-3">
        <Link href="/admin/blog" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary"><ArrowLeft size={16} />Back to blog</Link>
        <Link href={`/admin/blog/edit/${post.id}`} className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"><Pencil size={15} />Edit post</Link>
      </div>
      <article className="mx-auto max-w-[920px] overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-slate-200/70">
        <div className="relative aspect-[2.05/1] w-full overflow-hidden bg-slate-200">
          {coverImage ? (
            <img src={coverImage} alt={post.coverAlt} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-slate-400">No featured image</div>
          )}
          <span className={`absolute left-4 top-4 rounded-sm px-2 py-1 text-[10px] font-bold uppercase tracking-wide ${CATEGORY_COLORS[post.category]}`}>
            {post.category}
          </span>
        </div>

        <div className="px-6 py-7 sm:px-8">
          <h1 className="max-w-3xl text-3xl font-bold leading-[1.15] tracking-tight text-slate-950">{post.title}</h1>

          <div className="mt-5 flex items-center gap-3">
            <AuthorAvatar post={post} />
            <div>
              <p className="text-sm font-medium text-slate-800">{post.author}</p>
              <p className="text-[11px] text-slate-500">
                {post.authorRole} • Published {post.publishedAt} • {post.readTime}
              </p>
            </div>
          </div>

          <div className="my-7 border-t border-slate-200" />

          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_250px]">
            <div>
              <MarkdownContent value={post.content} />
            </div>

            <aside className="space-y-5">
              <section className="rounded-sm bg-indigo-50 p-4 ring-1 ring-indigo-100">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                  <Mail size={17} className="text-blue-700" />
                  Stay Updated
                </div>
                <p className="mt-2 text-[11px] leading-4 text-slate-500">
                  Get the latest NCLEX tips and clinical practice updates delivered to your inbox.
                </p>
                <input
                  type="email"
                  placeholder="Email address"
                  className="mt-3 w-full border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-blue-400"
                />
                <button className="mt-2 w-full bg-blue-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-800">
                  Subscribe
                </button>
              </section>

              <section className="border border-slate-200 bg-white">
                <h2 className="border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800">Related Articles</h2>
                <div className="divide-y divide-slate-200">
                  {RELATED_ARTICLES.map((item) => (
                    <div key={item.title} className="px-4 py-3">
                      <p className="text-xs font-semibold leading-4 text-slate-800">{item.title}</p>
                      <p className="mt-1 text-[9px] text-slate-400">{item.date}</p>
                    </div>
                  ))}
                </div>
              </section>
            </aside>
          </div>
        </div>
      </article>
    </main>
  );
}
