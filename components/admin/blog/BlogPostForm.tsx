"use client";

import { ChangeEvent, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Bold, Eye, Heading1, Heading2, ImagePlus, Italic, Link2, List, ListOrdered, Underline } from "lucide-react";
import Link from "next/link";
import { BLOG_CATEGORIES, type BlogCategory, type BlogPost } from "@/lib/Blogdata";
import { useCreateBlogMutation, useUpdateBlogMutation } from "@/redux/features/api/blog/blogApi";
import { normalizeBlogPost, toBlogFormData } from "@/lib/blogApiMapper";
import type { BlogApiStatus } from "@/types/blog";
import toast from "react-hot-toast";
import Image from "next/image";

const MOCK_CONTENT = `<p>Preparing for the NCLEX requires more than memorizing facts; it demands confident clinical reasoning and the ability to apply knowledge to real patient scenarios.</p>\n<h2>Understanding the Next Generation NCLEX</h2>\n<p>The NGN focuses on recognizing cues, analyzing data, prioritizing hypotheses, taking action, and evaluating outcomes.</p>\n<blockquote>Clinical judgment is the foundation of safe and effective nursing practice.</blockquote>\n<h2>Key Strategies</h2>\n<ul>\n  <li><strong>Prioritize airway, breathing, and circulation</strong> before lower-priority needs.</li>\n  <li><strong>Assess before implementing</strong> unless the patient faces an immediate threat.</li>\n  <li><strong>Look for unexpected findings</strong> that signal a complication.</li>\n</ul>\n<h2>Build Exam-Day Confidence</h2>\n<p>Use timed practice sessions to improve stamina and become comfortable with the testing experience.</p>`;

function plainText(value: string) {
  return value.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}

export default function BlogPostForm({ initialPost }: { initialPost?: BlogPost }) {
  const router = useRouter();
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [createBlog, { isLoading: isCreating }] = useCreateBlogMutation();
  const [updateBlog, { isLoading: isUpdating }] = useUpdateBlogMutation();
  const [title, setTitle] = useState(initialPost?.title ?? "How to Build Clinical Judgment for the Next Generation NCLEX");
  const [content, setContent] = useState(initialPost?.content ?? MOCK_CONTENT);
  const [category, setCategory] = useState<BlogCategory>(initialPost?.category ?? "NCLEX Prep");
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt ?? "");
  const [tagsInput, setTagsInput] = useState(initialPost?.tags.join(", ") ?? "NCLEX, CLINICAL JUDGMENT, STUDY TIPS");
  const [coverImage, setCoverImage] = useState(initialPost?.coverImage ?? "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=85");
  const [coverAlt, setCoverAlt] = useState(initialPost?.coverAlt ?? "Nursing professional reviewing clinical notes");
  const [featuredImage, setFeaturedImage] = useState<File | null>(null);
  const [isFeatured, setIsFeatured] = useState(Boolean((initialPost as (BlogPost & { isFeatured?: boolean }) | undefined)?.isFeatured));
  const [error, setError] = useState("");
  const isSaving = isCreating || isUpdating;

  const insertMarkup = (prefix: string, suffix = prefix, placeholder = "text") => {
    const el = contentRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = content.slice(start, end) || placeholder;
    setContent(content.slice(0, start) + prefix + selected + suffix + content.slice(end));
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(start + prefix.length, start + prefix.length + selected.length); });
  };

  const insertLine = (prefix: string, placeholder: string) => {
    const el = contentRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const leadingBreak = start > 0 && !content.slice(0, start).endsWith("\n") ? "\n" : "";
    setContent(content.slice(0, start) + leadingBreak + prefix + placeholder + content.slice(start));
    requestAnimationFrame(() => el.focus());
  };

  const uploadCover = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
      setError("Choose a JPG, PNG, GIF, or SVG image smaller than 5 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => { setCoverImage(String(reader.result ?? "")); setFeaturedImage(file); setError(""); };
    reader.readAsDataURL(file);
  };

  const buildPayload = (status: BlogApiStatus) => {
    if (!title.trim() || !content.trim()) {
      setError("A title and article content are required.");
      return null;
    }
    const text = plainText(content);
    return toBlogFormData({
      title: title.trim(),
      content,
      category,
      excerpt: excerpt.trim() || (text.length > 165 ? `${text.slice(0, 162)}...` : text),
      tags: tagsInput.split(",").map((tag) => tag.trim()).filter(Boolean).join(","),
      featuredImageAlt: coverAlt.trim() || title.trim(),
      isFeatured,
      status,
      featuredImage,
    });
  };

  const save = async (status: BlogApiStatus, preview = false) => {
    const body = buildPayload(status);
    if (!body) return;
    try {
      const response = initialPost
        ? await updateBlog({ id: initialPost.id, body }).unwrap()
        : await createBlog(body).unwrap();
      const savedPost = normalizeBlogPost(response.data);
      toast.success(initialPost ? "Blog updated successfully." : "Blog created successfully.");
      router.push(preview ? `/admin/blog/preview/${savedPost.id}` : "/admin/blog");
    } catch (requestError) {
      const message = (requestError as { data?: { message?: string } })?.data?.message ?? "Failed to save the blog post.";
      setError(message);
      toast.error(message);
    }
  };

  const toolbar = [
    ["Bold", Bold, "bold"], ["Italic", Italic, "italic"], ["Underline", Underline, "underline"],
    ["Heading 1", Heading1, "h1"], ["Heading 2", Heading2, "h2"], ["Bulleted list", List, "bullet"],
    ["Numbered list", ListOrdered, "number"], ["Link", Link2, "link"],
  ] as const;

  const runToolbarAction = (action: (typeof toolbar)[number][2]) => {
    if (action === "bold") insertMarkup("<strong>", "</strong>", "bold text");
    if (action === "italic") insertMarkup("<em>", "</em>", "italic text");
    if (action === "underline") insertMarkup("<u>", "</u>", "underlined text");
    if (action === "h1") insertLine("<h1>", "Heading</h1>");
    if (action === "h2") insertLine("<h2>", "Heading</h2>");
    if (action === "bullet") insertLine("<ul>\n  <li>", "List item</li>\n</ul>");
    if (action === "number") insertLine("<ol>\n  <li>", "List item</li>\n</ol>");
    if (action === "link") insertMarkup('<a href="https://example.com">', "</a>", "link text");
  };

  return (
    <div className="mx-auto max-w-6xl pb-8">
      <Link href="/admin/blog" className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary"><ArrowLeft size={16} />Back to blog</Link>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div><h1 className="text-2xl font-bold text-slate-800 md:text-3xl">{initialPost ? "Edit Blog Post" : "Create Blog Post"}</h1><p className="mt-1 text-sm text-slate-400">{initialPost ? "Update article details and publishing settings." : "Write and publish educational content for nursing students."}</p></div>
        <div className="flex flex-wrap gap-2">
          <button disabled={isSaving} type="button" onClick={() => save("draft", true)} className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"><Eye size={16} />Preview</button>
          <button disabled={isSaving} type="button" onClick={() => save("draft")} className="h-10 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50">Save Draft</button>
          <button disabled={isSaving} type="button" onClick={() => save("published")} className="h-10 rounded-xl bg-primary px-5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50">{isSaving ? "Saving..." : initialPost ? "Update Post" : "Publish Post"}</button>
        </div>
      </div>
      {error && <div className="mb-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-5">
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <label className="mb-2 block text-sm font-semibold text-slate-700">Post title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-lg font-semibold text-slate-800 outline-none focus:border-primary focus:bg-white" />
          </section>
          <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
            <div className="flex flex-wrap gap-1 border-b border-slate-100 px-4 py-3">
              {toolbar.map(([label, Icon, action]) => <button key={label} type="button" title={label} onClick={() => runToolbarAction(action)} className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-primary"><Icon size={17} /></button>)}
              <button type="button" title="Insert image" onClick={() => insertMarkup('<img src="', '" alt="Article image" />', "https://image-url.com")} className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-primary"><ImagePlus size={17} /></button>
            </div>
            <textarea ref={contentRef} value={content} onChange={(e) => setContent(e.target.value)} className="min-h-[540px] w-full resize-y px-5 py-5 text-sm leading-7 text-slate-700 outline-none" />
          </section>
        </div>
        <aside className="space-y-5">
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"><h2 className="text-lg font-bold text-slate-800">Post settings</h2><div className="mt-4 space-y-4">
            <label className="block text-sm font-medium text-slate-600">Category<select value={category} onChange={(e) => setCategory(e.target.value as BlogCategory)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-primary">{BLOG_CATEGORIES.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="block text-sm font-medium text-slate-600">Excerpt<textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} placeholder="Automatically generated when left empty" rows={3} className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-primary" /></label>
            <label className="block text-sm font-medium text-slate-600">Tags<input value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-primary" /><span className="mt-1 block text-xs text-slate-400">Separate tags with commas.</span></label>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-600"><input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} className="h-4 w-4 accent-primary" />Feature this post</label>
          </div></section>
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"><h2 className="text-lg font-bold text-slate-800">Featured image</h2><input ref={fileRef} type="file" accept="image/*" onChange={uploadCover} className="hidden" /><button type="button" onClick={() => fileRef.current?.click()} className="relative mt-4 flex min-h-40 w-full flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 text-slate-500 hover:border-primary">{coverImage ? <Image src={coverImage} alt={coverAlt} fill unoptimized sizes="320px" className="object-cover" /> : <><ImagePlus size={28} /><span className="mt-2 text-sm font-medium">Upload image</span></>}</button><input value={coverAlt} onChange={(e) => setCoverAlt(e.target.value)} placeholder="Image alt text" className="mt-3 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-primary" /></section>
        </aside>
      </div>
    </div>
  );
}
