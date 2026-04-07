"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  BadgeCheck,
  BookMarked,
  BookOpen,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Flag,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useGetUserLibraryCategoryMaterialsQuery } from "@/redux/features/api/library/libraryApi";
import {
  useBookmarkMaterialMutation,
  useRemoveBookmarkMaterialMutation,
} from "@/redux/features/api/library/libraryApi";
import { useAppSelector } from "@/redux/store/hooks";
import { getCookie } from "@/utils/cookie";
import type { LibraryMaterial } from "@/types/library";

const tabs = ["All Topics", "Saved", "In Progress"] as const;

function getDisplayTitle(categoryId: string, categoryName?: string) {
  if (categoryName) {
    return categoryName;
  }

  return decodeURIComponent(categoryId).replace(/-/g, " ");
}

function getTopicIcon(material: LibraryMaterial, index: number) {
  if (material.user_state === "completed") {
    return CheckCircle2;
  }

  if (material.progress_percentage !== null && material.progress_percentage > 0) {
    return BookMarked;
  }

  if (index % 4 === 3) {
    return Flag;
  }

  return BadgeCheck;
}

function getIconTone(material: LibraryMaterial) {
  if (material.user_state === "completed") {
    return "bg-emerald-50 text-emerald-500";
  }

  if (material.progress_percentage !== null && material.progress_percentage > 0) {
    return "bg-blue-50 text-blue-500";
  }

  return "bg-slate-50 text-slate-400";
}

function getBadgeTone(material: LibraryMaterial) {
  const label = `${material.badge_label} ${material.item_type}`.toLowerCase();

  if (material.user_state === "completed") {
    return "bg-emerald-100 text-emerald-700";
  }

  if (label.includes("high") || label.includes("guide")) {
    return "bg-blue-100 text-blue-700";
  }

  if (label.includes("advanced")) {
    return "bg-violet-100 text-violet-700";
  }

  if (label.includes("critical")) {
    return "bg-rose-100 text-rose-700";
  }

  return "bg-slate-100 text-slate-600";
}

function TopicRow({
  material,
  index,
  savedMaterials,
  onBookmarkChange,
}: {
  material: LibraryMaterial;
  index: number;
  savedMaterials: Record<string, boolean>;
  onBookmarkChange: (materialId: string, isSaved: boolean) => void;
}) {
  const Icon = getTopicIcon(material, index);
  const iconTone = getIconTone(material);
  const badgeTone = getBadgeTone(material);
  const mastery = material.progress_percentage ?? 0;
  const isCompleted = material.user_state === "completed";
  const isCritical = `${material.badge_label} ${material.item_type}`
    .toLowerCase()
    .includes("critical");
  const isSaved = savedMaterials[material.id] ?? material.is_saved;
  const materialHref = `/user/library/${material.category.id}/${material.id}`;
  const [bookmarkLoading, setBookmarkLoading] = useState(false);

  const [bookmarkMaterial] = useBookmarkMaterialMutation();
  const [removeBookmarkMaterial] = useRemoveBookmarkMaterialMutation();

  const handleBookmarkToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    setBookmarkLoading(true);
    try {
      if (isSaved) {
        await removeBookmarkMaterial(material.id).unwrap();
      } else {
        await bookmarkMaterial(material.id).unwrap();
      }
      onBookmarkChange(material.id, !isSaved);
    } catch (error) {
      console.error("Bookmark operation failed:", error);
    } finally {
      setBookmarkLoading(false);
    }
  };

  return (
    <div
      className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm transition-shadow hover:shadow-md md:px-5 md:py-5"
    >
      <button
        type="button"
        onClick={handleBookmarkToggle}
        disabled={bookmarkLoading}
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors ${
          isSaved ? "bg-blue-100 text-blue-500" : iconTone
        } ${
          bookmarkLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:opacity-80"
        }`}
      >
        <Bookmark
          className={`h-5 w-5 ${isSaved ? "fill-current" : ""}`}
        />
      </button>

      <Link
        href={materialHref}
        className="min-w-0 flex-1 group"
      >
        <h3 className="truncate text-base font-semibold text-slate-900 md:text-lg">
          {material.title}
        </h3>

        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="h-3.5 w-3.5" />
            {material.estimated_read_minutes} min read
          </span>

          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${badgeTone}`}>
            {material.badge_label}
          </span>

          {isCritical && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-500">
              <span className="text-base leading-none">!</span>
              Critical Focus
            </span>
          )}
        </div>
      </Link>

      <div className="hidden min-w-[130px] flex-col items-end gap-1 sm:flex">
        {isCompleted ? (
          <CheckCircle2 className="h-6 w-6 text-emerald-500" />
        ) : (
          <>
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              <span>Mastery</span>
              <span className="text-blue-500">{mastery}%</span>
            </div>
            <div className="h-1.5 w-[128px] rounded-full bg-slate-100">
              <div
                className="h-1.5 rounded-full bg-blue-500"
                style={{ width: `${mastery}%` }}
              />
            </div>
          </>
        )}
      </div>

      <Link href={materialHref} className="shrink-0">
        <ChevronRight className="h-5 w-5 text-slate-300" />
      </Link>
    </div>
  );
}

export default function LibraryCategoryPage() {
  const params = useParams<{ categoryId: string }>();
  const categoryId = Array.isArray(params.categoryId)
    ? params.categoryId[0]
    : params.categoryId;

  const accessToken = useAppSelector((state) => state.auth.accessToken);
  const cookieToken = getCookie("accessToken");
  const hasToken = Boolean(accessToken || cookieToken);

  const [savedMaterials, setSavedMaterials] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("All Topics");

  const { data, isLoading, isError, refetch } =
    useGetUserLibraryCategoryMaterialsQuery(categoryId, {
      skip: !categoryId || !hasToken,
    });

  const handleBookmarkChange = (materialId: string, isSaved: boolean) => {
    setSavedMaterials((prev) => ({
      ...prev,
      [materialId]: isSaved,
    }));
  };

  const categoryTitle = useMemo(() => {
    const apiCategoryName = data?.data?.[0]?.category?.name;
    return getDisplayTitle(categoryId ?? "", apiCategoryName);
  }, [categoryId, data?.data]);

  const materialCount = data?.meta.total ?? 0;
  const filteredMaterials = useMemo(() => {
    const materials = data?.data ?? [];

    if (activeTab === "Saved") {
      return materials.filter((material) => {
        const localSaved = savedMaterials[material.id];
        return localSaved !== undefined ? localSaved : material.is_saved;
      });
    }

    if (activeTab === "In Progress") {
      return materials.filter((material) => material.has_viewed);
    }

    return materials;
  }, [activeTab, data?.data, savedMaterials]);

  return (
    <div className="space-y-5 pb-6">
      <section className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <Link
            href="/user/library"
            className="inline-flex items-center gap-1 text-sm font-semibold text-blue-500 transition-colors hover:text-blue-600"
          >
            <ChevronLeft className="h-4 w-4" />
            {categoryTitle}
          </Link>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            {categoryTitle}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {materialCount} materials available
          </p>
        </div>

        <div className="hidden rounded-2xl bg-slate-100 p-1 sm:flex">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                activeTab === tab
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-[28px] border border-slate-200 bg-slate-50/70 p-3 shadow-[0_16px_40px_rgba(15,23,42,0.06)] md:p-4">
        <div className="space-y-3">
          {filteredMaterials.map((material, index) => (
            <TopicRow
              key={material.id}
              material={material}
              index={index}
              savedMaterials={savedMaterials}
              onBookmarkChange={handleBookmarkChange}
            />
          ))}
        </div>

        {!isLoading && filteredMaterials.length === 0 && !isError && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-10 text-center text-sm text-slate-500">
            No materials found for this tab.
          </div>
        )}

        {isLoading && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-10 text-center text-sm text-slate-500">
            Loading materials...
          </div>
        )}

        {isError && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            Could not load materials. Please try again.
            <button
              type="button"
              onClick={() => refetch()}
              className="ml-2 font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
