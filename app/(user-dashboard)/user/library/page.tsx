"use client";

import Link from "next/link";
import {
    Baby,
    BookMarked,
    BookOpen,
    Brain,
    Download,
    History,
    FileText,
    HeartPulse,
    Search,
    Syringe,
    UserRound,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
    useGetUserLibraryHomeQuery,
    useSearchUserLibraryQuery,
} from "@/redux/features/api/library/libraryApi";
import type {
    LibraryCategory,
    LibrarySearchMaterial,
    LibraryStudyGuide,
} from "@/types/library";

const savedTopics = {
    title: "Saved Topics",
    subtitle: "12 items bookmarked for review",
};

const categoryStyles = [
    {
        icon: Syringe,
        accent: "from-blue-50 to-blue-100",
        iconWrap: "bg-blue-100 text-primary",
    },
    {
        icon: Baby,
        accent: "from-indigo-50 to-indigo-100",
        iconWrap: "bg-indigo-100 text-indigo-600",
    },
    {
        icon: HeartPulse,
        accent: "from-rose-50 to-rose-100",
        iconWrap: "bg-rose-100 text-rose-600",
    },
    {
        icon: UserRound,
        accent: "from-pink-50 to-pink-100",
        iconWrap: "bg-pink-100 text-pink-600",
    },
    {
        icon: Brain,
        accent: "from-emerald-50 to-emerald-100",
        iconWrap: "bg-emerald-100 text-emerald-600",
    },
    {
        icon: BookOpen,
        accent: "from-orange-50 to-orange-100",
        iconWrap: "bg-orange-100 text-orange-600",
    },
];

const studyGuideStyles = [
    { iconTone: "bg-red-50 text-red-500", icon: FileText },
    { iconTone: "bg-blue-50 text-primary", icon: BookOpen },
    { iconTone: "bg-orange-50 text-orange-500", icon: FileText },
    { iconTone: "bg-emerald-50 text-emerald-600", icon: BookOpen },
];

function getCategoryCard(category: LibraryCategory, index: number) {
    const fallbackStyle = categoryStyles[index % categoryStyles.length];

    return {
        id: category.id,
        title: category.name,
        count: `${category.total_materials} Topics`,
        icon: fallbackStyle.icon,
        accent: fallbackStyle.accent,
        iconWrap: fallbackStyle.iconWrap,
        highlighted: index === 2,
    };
}

function getStudyGuideCard(guide: LibraryStudyGuide, index: number) {
    const fallbackStyle = studyGuideStyles[index % studyGuideStyles.length];

    return {
        id: guide.id,
        title: guide.title,
        subtitle: `${guide.description || "Quick reference"} • ${guide.page_count || 0} pages`,
        icon: fallbackStyle.icon,
        iconTone: fallbackStyle.iconTone,
        iconBadge: guide.badge_label || guide.item_type || "Guide",
        fileUrl: guide.file_url,
    };
}

function getSearchMaterialTone(material: LibrarySearchMaterial) {
    if (material.is_completed || material.reading_progress?.status === "completed") {
        return "bg-emerald-100 text-emerald-700";
    }

    if (material.has_viewed) {
        return "bg-blue-100 text-blue-700";
    }

    return "bg-slate-100 text-slate-600";
}

function getSearchMaterialLabel(material: LibrarySearchMaterial) {
    if (material.is_completed || material.reading_progress?.status === "completed") {
        return "Completed";
    }

    if (material.has_viewed) {
        return "In Progress";
    }

    return "Unread";
}

export default function LibraryPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [showAllCategories, setShowAllCategories] = useState(false);
    const [showAllStudyGuides, setShowAllStudyGuides] = useState(false);
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
    const { data, isLoading, isError, refetch } = useGetUserLibraryHomeQuery();
    const {
        data: searchData,
        isLoading: isSearchLoading,
        isError: isSearchError,
        refetch: refetchSearch,
    } = useSearchUserLibraryQuery(debouncedSearchTerm, {
        skip: !debouncedSearchTerm.trim(),
    });

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setDebouncedSearchTerm(searchTerm.trim());
        }, 350);

        return () => window.clearTimeout(timer);
    }, [searchTerm]);

    const savedBookmarkedCount = data?.data.saved_topics.total_bookmarked ?? 0;

    const dynamicCategories = useMemo(() => {
        const apiCategories = data?.data.medical_categories ?? [];
        return apiCategories.map((category, index) =>
            getCategoryCard(category, index),
        );
    }, [data?.data.medical_categories]);

    const dynamicStudyGuides = useMemo(() => {
        const apiGuides = data?.data.study_guides ?? [];
        return apiGuides.map((guide, index) => getStudyGuideCard(guide, index));
    }, [data?.data.study_guides]);

    const filteredCategories = useMemo(() => {
        if (!searchTerm.trim()) {
            return dynamicCategories;
        }

        const term = searchTerm.toLowerCase();
        return dynamicCategories.filter((category) =>
            category.title.toLowerCase().includes(term),
        );
    }, [dynamicCategories, searchTerm]);

    const filteredStudyGuides = useMemo(() => {
        if (!searchTerm.trim()) {
            return dynamicStudyGuides;
        }

        const term = searchTerm.toLowerCase();
        return dynamicStudyGuides.filter(
            (guide) =>
                guide.title.toLowerCase().includes(term) ||
                guide.subtitle.toLowerCase().includes(term),
        );
    }, [dynamicStudyGuides, searchTerm]);

    const visibleCategories = useMemo(() => {
        if (showAllCategories) {
            return filteredCategories;
        }

        return filteredCategories.slice(0, 3);
    }, [filteredCategories, showAllCategories]);

    const visibleStudyGuides = useMemo(() => {
        if (showAllStudyGuides) {
            return filteredStudyGuides;
        }

        return filteredStudyGuides.slice(0, 3);
    }, [filteredStudyGuides, showAllStudyGuides]);

    const isSearching = Boolean(debouncedSearchTerm.trim());
    const searchMaterials = searchData?.data.materials ?? [];
    const recentSearches = searchData?.data.recent_searches ?? [];
    const trendingTopics = searchData?.data.trending_topics ?? [];

    if (isSearching) {
        return (
            <div className="space-y-6 pb-8">
                <section className="relative overflow-hidden rounded-[28px] md:p-5">
                    <div className="relative max-w-[760px]">
                        <label
                            htmlFor="library-search"
                            className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm transition-shadow focus-within:shadow-md md:px-6"
                        >
                            <Search className="h-5 w-5 shrink-0 text-slate-400" />
                            <input
                                id="library-search"
                                type="search"
                                value={searchTerm}
                                onChange={(event) => setSearchTerm(event.target.value)}
                                placeholder="Search pharmacology, symptoms, topics..."
                                className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 md:text-base"
                            />
                        </label>
                    </div>
                </section>

                <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
                    <section className="space-y-4">
                        <div className="flex items-center justify-between gap-4">
                            <h2 className="text-xl font-semibold tracking-tight text-slate-800">
                                Search Results for &quot;{debouncedSearchTerm}&quot;
                            </h2>
                        </div>

                        {isSearchLoading && (
                            <p className="text-sm text-slate-500">Searching materials...</p>
                        )}

                        {isSearchError && (
                            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                                Could not load search results. Please try again.
                                <button
                                    type="button"
                                    onClick={() => refetchSearch()}
                                    className="ml-2 font-semibold underline"
                                >
                                    Retry
                                </button>
                            </div>
                        )}

                        <div className="space-y-3">
                            {searchMaterials.map((material) => {
                                const statusLabel = getSearchMaterialLabel(material);
                                const statusTone = getSearchMaterialTone(material);

                                return (
                                    <Link
                                        key={material.id}
                                        href={`/user/library/${material.category.id}/${material.id}`}
                                        className="flex items-center gap-4 rounded-[18px] border border-slate-200 bg-white px-4 py-4 shadow-[0_1px_0_rgba(15,23,42,0.02),0_8px_22px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_rgba(37,99,235,0.08)]"
                                    >
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                                            <FileText className="h-5 w-5" />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                                                    {material.item_type || "Material"}
                                                </span>
                                                <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${statusTone}`}>
                                                    {statusLabel}
                                                </span>
                                            </div>

                                            <h3 className="mt-1 truncate text-sm font-semibold text-slate-800 md:text-[15px]">
                                                {material.title}
                                            </h3>
                                            <p className="mt-0.5 line-clamp-2 text-xs text-slate-500 md:text-sm">
                                                {material.description}
                                            </p>
                                        </div>

                                        <div className="hidden flex-col items-end gap-1 md:flex">
                                            <span className="text-xs font-medium text-slate-400">
                                                {material.page_count} pages
                                            </span>
                                        </div>
                                    </Link>
                                );
                            })}

                            {!isSearchLoading && searchMaterials.length === 0 && !isSearchError && (
                                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-10 text-center text-sm text-slate-500">
                                    No materials found for this search.
                                </div>
                            )}
                        </div>
                    </section>

                    <aside className="space-y-4">
                        <section className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.02),0_10px_24px_rgba(15,23,42,0.04)]">
                            <div className="flex items-center justify-between gap-4">
                                <h3 className="text-lg font-semibold text-slate-800">Recent Searches</h3>
                                <span className="text-sm font-medium text-blue-600">Clear All</span>
                            </div>

                            <div className="mt-4 flex flex-wrap gap-2">
                                {recentSearches.map((item) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => setSearchTerm(item.query)}
                                        className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-200"
                                    >
                                        <History className="h-4 w-4" />
                                        {item.query}
                                    </button>
                                ))}
                            </div>
                        </section>

                        <section className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.02),0_10px_24px_rgba(15,23,42,0.04)]">
                            <h3 className="text-lg font-semibold text-slate-800">Trending Topics</h3>
                            <div className="mt-4 space-y-3">
                                {trendingTopics.map((topic) => (
                                    <div key={topic.topic_id} className="flex items-center gap-3 rounded-2xl bg-slate-50 px-3 py-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                                            <Brain className="h-4 w-4" />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <h4 className="truncate text-sm font-semibold text-slate-800">{topic.title}</h4>
                                            <p className="truncate text-xs text-slate-500">{topic.subtitle}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </aside>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-7 pb-6">
            <section className="relative overflow-hidden rounded-[28px] md:p-5">
                <div className="relative max-w-[760px]">
                    <label
                        htmlFor="library-search"
                        className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm transition-shadow focus-within:shadow-md md:px-6"
                    >
                        <Search className="h-5 w-5 shrink-0 text-slate-400" />
                        <input
                            id="library-search"
                            type="search"
                            value={searchTerm}
                            onChange={(event) => setSearchTerm(event.target.value)}
                            placeholder="Search pharmacology, symptoms, topics..."
                            className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 md:text-base"
                        />
                    </label>
                </div>
            </section>

            <section className="rounded-[28px] bg-[#233f92] px-5 py-5 text-white shadow-[0_20px_50px_rgba(35,63,146,0.28)] md:px-6 md:py-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-white shadow-inner">
                            <BookMarked className="h-5 w-5" />
                        </div>

                        <div>
                            <h2 className="text-lg font-semibold leading-tight md:text-xl">
                                {savedTopics.title}
                            </h2>
                            <p className="text-sm text-blue-100/90">
                                {savedBookmarkedCount} items bookmarked for review
                            </p>
                        </div>
                    </div>

                    <Link
                        href="/user/library/saved-materials"
                        className="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-[#233f92] shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-blue-50"
                    >
                        View All
                    </Link>
                </div>
            </section>

            <section className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-semibold tracking-tight text-slate-800">
                            Medical Categories
                        </h2>
                    </div>

                    {filteredCategories.length > 3 && (
                        <button
                            type="button"
                            onClick={() => setShowAllCategories((prev) => !prev)}
                            className="text-sm font-medium text-primary transition-colors hover:text-blue-700"
                        >
                            {showAllCategories ? "Show Less" : "See All"}
                        </button>
                    )}
                </div>

                <div id="categories" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {visibleCategories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <Link
                                key={category.id}
                                href={`/user/library/${category.id}`}
                                className={`group rounded-[24px] border bg-white p-5 shadow-[0_1px_0_rgba(15,23,42,0.02),0_10px_24px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_rgba(37,99,235,0.08)] ${category.highlighted ? "border-blue-400 ring-1 ring-blue-400" : "border-slate-200"}`}
                            >
                                <div
                                    className={`mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${category.accent} ${category.iconWrap} transition-transform duration-300 group-hover:scale-105`}
                                >
                                    <Icon className="h-5 w-5" />
                                </div>

                                <h3 className="text-[17px] font-semibold text-slate-800">
                                    {category.title}
                                </h3>
                                <p className="mt-1 text-sm text-slate-500">{category.count}</p>
                            </Link>
                        );
                    })}
                </div>

                {!isLoading && filteredCategories.length === 0 && !isError && (
                    <p className="text-sm text-slate-500">No categories found.</p>
                )}

                {isLoading && (
                    <p className="text-sm text-slate-500">Loading library categories...</p>
                )}

                {isError && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                        Could not load categories. Please try again.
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

            <section id="study-guides" className="space-y-4 rounded-[24px] bg-white px-0 py-1">
                <div className="flex items-center justify-between gap-4">
                    <h2 className="text-[22px] font-semibold tracking-tight text-slate-800">
                        Study Guides
                    </h2>

                    {filteredStudyGuides.length > 3 && (
                        <button
                            type="button"
                            onClick={() => setShowAllStudyGuides((prev) => !prev)}
                            className="text-sm font-medium text-primary transition-colors hover:text-blue-700"
                        >
                            {showAllStudyGuides ? "Show Less" : "View All"}
                        </button>
                    )}
                </div>

                <div className="grid gap-4 xl:grid-cols-3">
                    {visibleStudyGuides.map((guide) => {
                        const Icon = guide.icon;

                        return (
                            <article
                                key={guide.id ?? guide.title}
                                className="flex items-center gap-4 rounded-[18px] border border-slate-200 bg-white px-4 py-4 shadow-[0_1px_0_rgba(15,23,42,0.02),0_8px_22px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_rgba(37,99,235,0.08)]"
                            >
                                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${guide.iconTone}`}>
                                    <Icon className="h-5 w-5" />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-2">
                                        <h3 className="truncate text-sm font-semibold text-slate-800 md:text-[15px]">
                                            {guide.title}
                                        </h3>
                                    </div>
                                    <p className="mt-0.5 text-xs text-slate-500 md:text-sm">
                                        {guide.subtitle}
                                    </p>
                                </div>

                                <a
                                    href={guide.fileUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`Download ${guide.title}`}
                                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-colors hover:bg-blue-50 hover:text-primary"
                                >
                                    <Download className="h-4 w-4" />
                                </a>
                            </article>
                        );
                    })}
                </div>

                {isLoading && (
                    <p className="text-sm text-slate-500">Loading study guides...</p>
                )}

                {!isLoading && filteredStudyGuides.length === 0 && !isError && (
                    <p className="text-sm text-slate-500">No study guides found.</p>
                )}
            </section>
        </div>
    );
}
