"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Bookmark, Search } from "lucide-react";
import { useAppSelector } from "@/redux/store/hooks";
import { getCookie } from "@/utils/cookie";
import { useGetUserLibrarySavedMaterialsQuery } from "@/redux/features/api/library/libraryApi";
import type { LibrarySavedMaterialResponse } from "@/types/library";

function formatDate(dateValue: string) {
  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return "Recently updated";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(date);
}

function getIconTone(index: number) {
  const tones = [
    "bg-blue-50 text-blue-600",
    "bg-emerald-50 text-emerald-600",
    "bg-orange-50 text-orange-500",
    "bg-violet-50 text-violet-600",
    "bg-rose-50 text-rose-500",
  ];

  return tones[index % tones.length];
}

function getBadgeTone(categoryName: string) {
  const label = categoryName.toLowerCase();

  if (label.includes("maternal")) {
    return "bg-blue-100 text-blue-700";
  }

  if (label.includes("pediatric")) {
    return "bg-emerald-100 text-emerald-700";
  }

  if (label.includes("pharmacology")) {
    return "bg-violet-100 text-violet-700";
  }

  if (label.includes("surgical")) {
    return "bg-orange-100 text-orange-700";
  }

  return "bg-slate-100 text-slate-600";
}

function SavedMaterialCard({ material, index }: { material: LibrarySavedMaterialResponse; index: number }) {
  const iconTone = getIconTone(index);
  const badgeTone = getBadgeTone(material.category.name);
  const updatedAt = formatDate(material.updated_at);
  const materialHref = `/user/library/${material.category.id}/${material.id}`;

  return (
    <Link
      href={materialHref}
      className="flex items-center gap-4 rounded-[18px] border border-slate-200 bg-white px-4 py-4 shadow-[0_1px_0_rgba(15,23,42,0.02),0_8px_22px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_rgba(37,99,235,0.08)]"
    >
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${iconTone}`}>
        <Bookmark className="h-5 w-5 fill-current" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${badgeTone}`}>
            {material.category.name}
          </span>
          <span className="text-[11px] font-medium text-slate-400">{updatedAt}</span>
        </div>

        <h3 className="mt-1 truncate text-sm font-semibold text-slate-900 md:text-[15px]">
          {material.title}
        </h3>

        <p className="mt-0.5 truncate text-xs text-slate-500 md:text-sm">
          {material.description || `${material.page_count} pages • ${material.estimated_read_minutes} min read`}
        </p>
      </div>

      <ArrowRight className="h-5 w-5 shrink-0 text-slate-300" />
    </Link>
  );
}

export default function SavedMaterialsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Topics");

  const accessToken = useAppSelector((state) => state.auth.accessToken);
  const cookieToken = getCookie("accessToken");
  const hasToken = Boolean(accessToken || cookieToken);

  const { data, isLoading, isError, refetch } = useGetUserLibrarySavedMaterialsQuery(undefined, {
    skip: !hasToken,
  });

  const savedMaterials = data?.data ?? [];

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(savedMaterials.map((material) => material.category.name)),
    );

    return ["All Topics", ...uniqueCategories];
  }, [savedMaterials]);

  const filteredMaterials = useMemo(() => {
    let results = savedMaterials;

    if (activeCategory !== "All Topics") {
      results = results.filter((material) => material.category.name === activeCategory);
    }

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      results = results.filter(
        (material) =>
          material.title.toLowerCase().includes(term) ||
          material.description.toLowerCase().includes(term) ||
          material.category.name.toLowerCase().includes(term),
      );
    }

    return results;
  }, [activeCategory, savedMaterials, searchTerm]);

  const totalSaved = data?.meta.total ?? savedMaterials.length;

  return (
    <div className="space-y-6 pb-8">
      <section className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-[30px]">
            Saved Topics
          </h1>
          <p className="mt-1 text-sm text-slate-500 md:text-base">
            Review your bookmarked study materials and clinical guides.
          </p>
        </div>

      </section>

      <section className="max-w-3xl">
        <label
          htmlFor="saved-materials-search"
          className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm transition-shadow focus-within:shadow-md"
        >
          <Search className="h-5 w-5 shrink-0 text-slate-400" />
          <input
            id="saved-materials-search"
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search saved topics..."
            className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 md:text-base"
          />
        </label>
      </section>

      <section className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const isActive = category === activeCategory;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "border-blue-700 bg-blue-700 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-blue-700"
              }`}
            >
              {category}
            </button>
          );
        })}
      </section>

      <section className="space-y-3">
        {filteredMaterials.map((material, index) => (
          <SavedMaterialCard key={material.id} material={material} index={index} />
        ))}

        {!isLoading && filteredMaterials.length === 0 && (
          <div className="rounded-[24px] border border-dashed border-slate-300 bg-white px-6 py-14 text-center text-sm text-slate-500">
            No saved materials found.
          </div>
        )}
      </section>

      <section className="rounded-[24px] border border-slate-200 bg-slate-50 px-6 py-12 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm">
          <Bookmark className="h-6 w-6" />
        </div>
        <p className="mt-5 text-sm font-medium text-slate-500">
          You&apos;ve reached the end of your saved items.
        </p>
        <Link href="/user/library" className="mt-2 inline-block text-sm font-semibold text-blue-700">
          Browse more library topics
        </Link>
      </section>

      {isLoading && (
        <p className="text-sm text-slate-500">Loading saved materials...</p>
      )}

      {isError && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          Could not load saved materials. Please try again.
          <button
            type="button"
            onClick={() => refetch()}
            className="ml-2 font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      <div className="text-xs text-slate-400">{totalSaved} saved materials</div>
    </div>
  );
}
