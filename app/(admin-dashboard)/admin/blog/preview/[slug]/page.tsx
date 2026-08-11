"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Mail, Pencil } from "lucide-react";
import { CATEGORY_COLORS, RELATED_ARTICLES } from "@/lib/Blogdata";
import { extractBlogDetail, normalizeBlogPost, sanitizeBlogHtml } from "@/lib/blogApiMapper";
import { useGetAdminBlogByIdQuery } from "@/redux/features/api/blog/blogApi";
import Image from "next/image";

export default function BlogPreviewPage() {
  const { slug: id } = useParams<{ slug: string }>();
  const { data, isLoading, isError } = useGetAdminBlogByIdQuery(id, { skip: !id });
  const apiPost = data?.data ? extractBlogDetail(data.data) : null;
  const post = apiPost ? normalizeBlogPost(apiPost) : null;

  if (isLoading) return <div className="mx-auto max-w-5xl px-6 py-16 text-sm text-slate-500">Loading article...</div>;
  if (isError || !post) return <div className="mx-auto max-w-5xl px-6 py-16"><h1 className="text-2xl font-bold text-slate-900">Post not found</h1><Link href="/admin/blog" className="mt-4 inline-block text-sm font-semibold text-primary">Back to Blog &amp; Content</Link></div>;

  const avatarIsImage = post.authorAvatar.startsWith("http");

  return (
    <main className="min-h-screen bg-slate-50 pb-8">
      <div className="mx-auto mb-4 flex max-w-[920px] items-center justify-between gap-3">
        <Link href="/admin/blog" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary"><ArrowLeft size={16} />Back to blog</Link>
        <Link href={`/admin/blog/edit/${post.id}`} className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"><Pencil size={15} />Edit post</Link>
      </div>
      <article className="mx-auto max-w-[920px] overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-slate-200/70">
        <div className="relative aspect-[2.05/1] w-full overflow-hidden bg-slate-200">
          {post.coverImage ? <Image src={post.coverImage} alt={post.coverAlt} fill unoptimized sizes="920px" className="object-cover" /> : <div className="flex h-full items-center justify-center text-sm text-slate-400">No featured image</div>}
          <span className={`absolute left-4 top-4 rounded-sm px-2 py-1 text-[10px] font-bold uppercase tracking-wide ${CATEGORY_COLORS[post.category]}`}>{post.category}</span>
        </div>
        <div className="px-6 py-7 sm:px-8">
          <h1 className="max-w-3xl text-3xl font-bold leading-[1.15] tracking-tight text-slate-950">{post.title}</h1>
          <div className="mt-5 flex items-center gap-3">
            {avatarIsImage ? <Image src={post.authorAvatar} alt={post.author} width={40} height={40} unoptimized className="h-10 w-10 rounded-full object-cover" /> : <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-white">{post.authorAvatar}</div>}
            <div><p className="text-sm font-medium text-slate-800">{post.author}</p><p className="text-[11px] text-slate-500">{post.authorRole} • Published {post.publishedAt} • {post.readTime}</p></div>
          </div>
          <div className="my-7 border-t border-slate-200" />
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_250px]">
            <div className="text-[15px] leading-7 text-slate-700 [&_a]:text-primary [&_a]:underline [&_blockquote]:my-6 [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-4 [&_h1]:mb-4 [&_h1]:mt-7 [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:mb-3 [&_h2]:mt-7 [&_h2]:text-[22px] [&_h2]:font-bold [&_li]:mb-2 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-4 [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6" dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(post.content) }} />
            <aside className="space-y-5">
              <section className="rounded-sm bg-indigo-50 p-4 ring-1 ring-indigo-100"><div className="flex items-center gap-2 text-sm font-semibold text-slate-800"><Mail size={17} className="text-primary" />Stay Updated</div><p className="mt-2 text-[11px] leading-4 text-slate-500">Get the latest NCLEX tips and clinical practice updates delivered to your inbox.</p></section>
              <section className="border border-slate-200 bg-white"><h2 className="border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800">Related Articles</h2><div className="divide-y divide-slate-200">{RELATED_ARTICLES.map((item) => <div key={item.title} className="px-4 py-3"><p className="text-xs font-semibold leading-4 text-slate-800">{item.title}</p><p className="mt-1 text-[9px] text-slate-400">{item.date}</p></div>)}</div></section>
            </aside>
          </div>
        </div>
      </article>
    </main>
  );
}
