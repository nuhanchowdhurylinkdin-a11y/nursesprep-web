"use client";

import { ChangeEvent, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Bold, Eye, Heading1, Heading2, ImagePlus, Italic, Link2, List, ListOrdered, Underline } from "lucide-react";
import Link from "next/link";
import { AUTHORS, BLOG_CATEGORIES, type BlogCategory, type BlogPost, type BlogStatus } from "@/lib/Blogdata";
import { saveLocalBlogPost } from "@/lib/blogClientStore";

const AUTHOR_ROLE: Record<string, string> = {
  "Dr. Sarah Jenkins": "Lead Educator, RN, MSN",
  "Dr. J. Smith": "Lead Educator",
  "S. Davis, RN": "Clinical Instructor",
  "M. Thompson, NP": "Nurse Practitioner",
};

const MOCK_CONTENT = `Preparing for the NCLEX requires more than memorizing facts; it demands confident clinical reasoning and the ability to apply knowledge to real patient scenarios.\n\n## Understanding the Next Generation NCLEX\n\nThe NGN focuses on recognizing cues, analyzing data, prioritizing hypotheses, taking action, and evaluating outcomes.\n\n> Clinical judgment is the foundation of safe and effective nursing practice.\n\n## Key Strategies\n\n- **Prioritize airway, breathing, and circulation** before lower-priority needs.\n- **Assess before implementing** unless the patient faces an immediate threat.\n- **Look for unexpected findings** that signal a complication.\n\n## Build Exam-Day Confidence\n\nUse timed practice sessions to improve stamina and become comfortable with the testing experience.`;

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
}

function plainText(value: string) {
  return value.replace(/[#>*_`~\-]/g, " ").replace(/\s+/g, " ").trim();
}

function initials(name: string) {
  return name.replace(/Dr\.|RN|MSN|NP|,/gi, "").trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("");
}

export default function BlogPostForm({ initialPost }: { initialPost?: BlogPost }) {
  const router = useRouter();
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState(initialPost?.title ?? "How to Build Clinical Judgment for the Next Generation NCLEX");
  const [content, setContent] = useState(initialPost?.content ?? MOCK_CONTENT);
  const [category, setCategory] = useState<BlogCategory>(initialPost?.category ?? "NCLEX Prep");
  const [author, setAuthor] = useState(initialPost?.author ?? AUTHORS[0]);
  const [tagsInput, setTagsInput] = useState(initialPost?.tags.join(", ") ?? "NCLEX, CLINICAL JUDGMENT, STUDY TIPS");
  const [coverImage, setCoverImage] = useState(initialPost?.coverImage ?? "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=85");
  const [coverAlt, setCoverAlt] = useState(initialPost?.coverAlt ?? "Nursing professional reviewing clinical notes");
  const [error, setError] = useState("");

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
    if (!file.type.startsWith("image/") || file.size > 2 * 1024 * 1024) {
      setError("Choose a JPG, PNG, GIF, or SVG image smaller than 2 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => { setCoverImage(String(reader.result ?? "")); setError(""); };
    reader.readAsDataURL(file);
  };

  const buildPost = (status: BlogStatus): BlogPost | null => {
    if (!title.trim() || !content.trim()) {
      setError("A title and article content are required.");
      return null;
    }
    const text = plainText(content);
    return {
      id: initialPost?.id ?? `local-${Date.now()}`,
      title: title.trim(),
      slug: initialPost?.slug ?? (slugify(title) || `post-${Date.now()}`),
      excerpt: text.length > 165 ? `${text.slice(0, 162)}...` : text,
      content,
      category,
      tags: tagsInput.split(",").map((tag) => tag.trim()).filter(Boolean),
      author,
      authorRole: AUTHOR_ROLE[author] ?? "Contributor",
      authorAvatar: initialPost?.authorAvatar ?? initials(author),
      coverImage,
      coverAlt: coverAlt.trim() || title.trim(),
      publishedAt: initialPost?.publishedAt ?? new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" }).format(new Date()),
      readTime: `${Math.max(1, Math.ceil(text.split(/\s+/).length / 200))} min read`,
      status,
      views: initialPost?.views ?? 0,
    };
  };

  const save = (status: BlogStatus, preview = false) => {
    const post = buildPost(status);
    if (!post) return;
    saveLocalBlogPost(post);
    router.push(preview ? `/admin/blog/preview/${post.slug}` : "/admin/blog");
  };

  const toolbar = [
    ["Bold", Bold, "bold"], ["Italic", Italic, "italic"], ["Underline", Underline, "underline"],
    ["Heading 1", Heading1, "h1"], ["Heading 2", Heading2, "h2"], ["Bulleted list", List, "bullet"],
    ["Numbered list", ListOrdered, "number"], ["Link", Link2, "link"],
  ] as const;

  const runToolbarAction = (action: (typeof toolbar)[number][2]) => {
    if (action === "bold") insertMarkup("**", "**", "bold text");
    if (action === "italic") insertMarkup("*", "*", "italic text");
    if (action === "underline") insertMarkup("<u>", "</u>", "underlined text");
    if (action === "h1") insertLine("# ", "Heading");
    if (action === "h2") insertLine("## ", "Heading");
    if (action === "bullet") insertLine("- ", "List item");
    if (action === "number") insertLine("1. ", "List item");
    if (action === "link") insertMarkup("[", "](https://example.com)", "link text");
  };

  return (
    <div className="mx-auto max-w-6xl pb-8">
      <Link href="/admin/blog" className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-primary"><ArrowLeft size={16} />Back to blog</Link>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div><h1 className="text-2xl font-bold text-slate-800 md:text-3xl">{initialPost ? "Edit Blog Post" : "Create Blog Post"}</h1><p className="mt-1 text-sm text-slate-400">{initialPost ? "Update article details and publishing settings." : "Write and publish educational content for nursing students."}</p></div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => save("Draft", true)} className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-600 hover:bg-slate-50"><Eye size={16} />Preview</button>
          <button type="button" onClick={() => save("Draft")} className="h-10 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50">Save Draft</button>
          <button type="button" onClick={() => save("Published")} className="h-10 rounded-xl bg-primary px-5 text-sm font-semibold text-white hover:bg-blue-700">{initialPost ? "Update Post" : "Publish Post"}</button>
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
              <button type="button" title="Insert image" onClick={() => insertMarkup("![Image description](", ")", "https://image-url.com")} className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-primary"><ImagePlus size={17} /></button>
            </div>
            <textarea ref={contentRef} value={content} onChange={(e) => setContent(e.target.value)} className="min-h-[540px] w-full resize-y px-5 py-5 text-sm leading-7 text-slate-700 outline-none" />
          </section>
        </div>
        <aside className="space-y-5">
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"><h2 className="text-lg font-bold text-slate-800">Post settings</h2><div className="mt-4 space-y-4">
            <label className="block text-sm font-medium text-slate-600">Category<select value={category} onChange={(e) => setCategory(e.target.value as BlogCategory)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-primary">{BLOG_CATEGORIES.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="block text-sm font-medium text-slate-600">Author<select value={author} onChange={(e) => setAuthor(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-primary">{AUTHORS.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="block text-sm font-medium text-slate-600">Tags<input value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-primary" /><span className="mt-1 block text-xs text-slate-400">Separate tags with commas.</span></label>
          </div></section>
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"><h2 className="text-lg font-bold text-slate-800">Featured image</h2><input ref={fileRef} type="file" accept="image/*" onChange={uploadCover} className="hidden" /><button type="button" onClick={() => fileRef.current?.click()} className="mt-4 flex min-h-40 w-full flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 text-slate-500 hover:border-primary">{coverImage ? <img src={coverImage} alt={coverAlt} className="h-44 w-full object-cover" /> : <><ImagePlus size={28} /><span className="mt-2 text-sm font-medium">Upload image</span></>}</button><input value={coverAlt} onChange={(e) => setCoverAlt(e.target.value)} placeholder="Image alt text" className="mt-3 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-primary" /></section>
        </aside>
      </div>
    </div>
  );
}
