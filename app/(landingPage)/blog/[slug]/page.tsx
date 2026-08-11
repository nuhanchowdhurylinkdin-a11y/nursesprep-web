"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Mail } from "lucide-react";
import {
  CATEGORY_COLORS,
  type BlogPost,
} from "@/lib/Blogdata";
import Footer from "@/components/layout/Footer";
import { extractBlogDetail, normalizeBlogPost, sanitizeBlogHtml } from "@/lib/blogApiMapper";
import { useGetPublicBlogBySlugQuery, useSubscribeToBlogsMutation } from "@/redux/features/api/blog/blogApi";
import toast from "react-hot-toast";
import Image from "next/image";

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

function BlogArticle({ post, relatedPosts }: { post: BlogPost; relatedPosts: BlogPost[] }) {
  const [email, setEmail] = useState("");
  const [subscribe, { isLoading: isSubscribing }] = useSubscribeToBlogsMutation();
  const handleSubscribe = async () => {
    if (!email.trim()) return toast.error("Please enter your email address.");
    try {
      await subscribe({ email: email.trim() }).unwrap();
      toast.success("You are subscribed to blog updates.");
      setEmail("");
    } catch (error) {
      toast.error((error as { data?: { message?: string } })?.data?.message ?? "Subscription failed.");
    }
  };
  return (
    <main className="min-h-screen bg-zinc-50 pt-12 md:pt-16">
      <div className="mx-auto w-full max-w-7xl px-6 lg:max-w-[80vw]">
      <article className="mx-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-white shadow-sm">
        <div className="relative h-[300px] overflow-hidden md:h-[440px]">
          {post.coverImage ? <Image src={post.coverImage} alt={post.coverAlt} fill unoptimized priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" /> : <div className="flex h-full items-center justify-center text-sm text-slate-400">No featured image</div>}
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
              <div className="text-base leading-relaxed text-slate-700 [&_a]:text-primary [&_a]:underline [&_blockquote]:my-7 [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-5 [&_h1]:mb-4 [&_h1]:mt-8 [&_h1]:text-3xl [&_h1]:font-bold [&_h2]:mb-3 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:mb-3 [&_h3]:mt-7 [&_h3]:text-xl [&_h3]:font-bold [&_img]:my-6 [&_img]:w-full [&_img]:rounded-2xl [&_li]:mb-2 [&_ol]:mb-7 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-5 [&_ul]:mb-7 [&_ul]:list-disc [&_ul]:pl-5" dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(post.content) }} />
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
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="mt-4 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-primary"
                />
                <button disabled={isSubscribing} onClick={handleSubscribe} type="button" className="mt-2 h-10 w-full rounded-xl bg-primary text-sm font-semibold text-white hover:bg-primary/90 disabled:opacity-50">
                  {isSubscribing ? "Subscribing..." : "Subscribe"}
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <h3 className="border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800">
                  Related Articles
                </h3>
                <div className="divide-y divide-slate-200">
                  {relatedPosts.length > 0 ? relatedPosts.map((article) => (
                    <Link href={`/blog/${article.slug}`} key={article.id} className="block px-4 py-3 transition hover:bg-slate-50">
                      <p className="text-sm font-semibold leading-5 text-slate-800">{article.title}</p>
                      <p className="mt-1 text-xs text-slate-400">{article.publishedAt}</p>
                    </Link>
                  )) : <p className="px-4 py-4 text-xs text-slate-400">No related articles yet.</p>}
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
  const { data, isLoading, isError } = useGetPublicBlogBySlugQuery(slug ?? "", { skip: !slug });
  const apiPost = data?.data ? extractBlogDetail(data.data) : null;
  const post = apiPost ? normalizeBlogPost(apiPost) : null;
  const detailData = data?.data && !("title" in data.data) ? data.data : null;
  const relatedApiPosts = detailData?.relatedPosts ?? detailData?.related_posts ?? [];
  const relatedPosts = relatedApiPosts.map(normalizeBlogPost);

  if (isLoading) {
    return <main className="min-h-screen bg-[#f7f8fb] py-20 text-center text-sm text-slate-500">Loading article...</main>;
  }

  if (isError || !post) {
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

  return <BlogArticle post={post} relatedPosts={relatedPosts} />;
}
