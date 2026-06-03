'use client';

import Link from "next/link";
import {
	BookOpen,
	Eye,
	FileText,
	GraduationCap,
	Search,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
	useGetAdminLibraryMaterialsQuery,
	useGetAdminLibraryOverviewQuery,
} from "@/redux/features/api/admin/adminLibraryApi";
import type { AdminLibraryMaterial } from "@/types/admin/adminLibraryTypes";
import {
	Bar,
	BarChart,
	CartesianGrid,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";



function getLevelTone(level: "RN" | "LPN") {
	if (level === "RN") {
		return "bg-blue-100 text-blue-700";
	}

	return "bg-indigo-100 text-indigo-700";
}

function getShortCategoryLabel(label: string) {
	const words = label?.trim()?.split(/\s+/);
	if (words?.length > 1) {
		return words[0];
	}

	return label?.length > 12 ? `${label.slice(0, 12)}...` : label;
}

export default function AdminLibraryPage() {
	const [selectedCategory, setSelectedCategory] = useState("all");
	const [currentPage, setCurrentPage] = useState(1);
	const [searchTerm, setSearchTerm] = useState("");
	const limit = 10;

	const { data: materialsData, isLoading, isError } = useGetAdminLibraryMaterialsQuery({
		page: currentPage,
		limit,
		search: searchTerm,
	});
	const { data: overviewData } = useGetAdminLibraryOverviewQuery();

	const materials = materialsData?.data ?? [];
	const meta = materialsData?.meta;
	const overview = overviewData?.data;
	const cards = overview?.cards;

	const totalPdfs = cards?.total_pdfs ?? 0;
	const rnMaterials = cards?.rn_materials ?? 0;
	const lpnMaterials = cards?.lpn_materials ?? 0;
	const totalViews = cards?.total_views ?? 0;

	const formatCount = (value: number) => new Intl.NumberFormat("en-US").format(value);
	const formatCompactCount = (value: number) =>
		new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(value);

	const stats = [
		{
			title: "Total PDFs",
			value: formatCount(totalPdfs),
			subtitle: `${formatCount(cards?.total_downloads ?? 0)} total downloads`,
			icon: FileText,
		},
		{
			title: "LPN Materials",
			value: formatCount(lpnMaterials),
			subtitle: totalPdfs ? `${Math.round((lpnMaterials / totalPdfs) * 100)}% of total library` : "0% of total library",
			icon: GraduationCap,
		},
		{
			title: "RN Materials",
			value: formatCount(rnMaterials),
			subtitle: totalPdfs ? `${Math.round((rnMaterials / totalPdfs) * 100)}% of total library` : "0% of total library",
			icon: BookOpen,
		},
		{
			title: "Total Views",
			value: formatCompactCount(totalViews),
			subtitle: `${formatCount(totalViews)} overall views`,
			icon: Eye,
		},
	] as const;

	const categoryDistribution = useMemo(() => {
		const items = overview?.pdfs_per_category ?? [];
		return items.map((item) => ({
			id: item.category_id,
			label: item.category_name,
			shortLabel: getShortCategoryLabel(item.category_name),
			total: Number(item.total) || 0,
		}));
	}, [overview?.pdfs_per_category]);

	const mostViewedTopics = useMemo(() => {
		const topics = overview?.most_viewed_topics ?? [];
		const parsed = topics.map((item) => ({
			title: item.topic_name,
			viewCount: Number(item.views) || 0,
		}));

		const maxViews = Math.max(...parsed.map((item) => item.viewCount), 1);
		return parsed.map((item) => ({
			...item,
			views: `${formatCount(item.viewCount)} views`,
			percent: Math.max(6, Math.round((item.viewCount / maxViews) * 100)),
		}));
	}, [overview?.most_viewed_topics]);

	const categoryOptions = useMemo(
		() => [
			{ value: "all", label: "All Categories" },
			...categoryDistribution.map((category) => ({
				value: category.id,
				label: category.label,
			})),
		],
		[categoryDistribution],
	);

	const filteredCategoryDistribution = useMemo(() => {
		if (selectedCategory === "all") {
			return categoryDistribution;
		}

		return categoryDistribution.filter((category) => category.id === selectedCategory);
	}, [categoryDistribution, selectedCategory]);

	const formatDate = (dateString: string) => {
		const date = new Date(dateString);
		return new Intl.DateTimeFormat("en-US", {
			year: "numeric",
			month: "short",
			day: "2-digit",
		}).format(date);
	};

	return (
		<div className="space-y-5">
			<section className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h1 className="text-2xl font-bold text-slate-900">Library Management</h1>
					<p className="mt-1 text-sm text-slate-500">
						Overview and analytics for medical study materials
					</p>
				</div>

				<Link
					href="/admin/library/all-pdfs"
					className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
				>
					<FileText className="h-4 w-4" />
					See All PDF
				</Link>
			</section>

			<section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
				{stats.map((item) => {
					const Icon = item.icon;

					return (
						<article
							key={item.title}
							className="rounded-2xl border border-slate-200 bg-white px-5 py-4"
						>
							<div className="flex items-start justify-between gap-3">
								<p className="text-sm font-medium text-slate-500">{item.title}</p>
								<span className="rounded-md bg-blue-50 p-1.5 text-blue-600">
									<Icon className="h-4 w-4" />
								</span>
							</div>

							<p className="mt-2 text-[34px] font-bold leading-none text-slate-900">
								{item.value}
							</p>
							<p className="mt-2 text-xs font-medium text-emerald-600">{item.subtitle}</p>
						</article>
					);
				})}
			</section>

			<section className="grid gap-4 xl:grid-cols-2">
				<article className="rounded-2xl border border-slate-200 bg-white p-5">
					<div className="mb-4 flex items-start justify-between gap-3">
						<div>
							<h2 className="text-xl font-semibold text-slate-900">PDFs per Category</h2>
							<p className="text-sm text-slate-500">Distribution across disciplines</p>
						</div>

						<select
							value={selectedCategory}
							onChange={(event) => setSelectedCategory(event.target.value)}
							className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 outline-none"
						>
							{categoryOptions.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>
					</div>

					<div className="mt-6 h-[250px]">
						{filteredCategoryDistribution.length === 0 ? (
							<p className="pt-16 text-center text-sm text-slate-500">No category analytics found.</p>
						) : (
							<ResponsiveContainer width="100%" height="100%">
								<BarChart
									data={filteredCategoryDistribution}
									margin={{ top: 8, right: 8, left: 8, bottom: 0 }}
									barCategoryGap={18}
								>
									<CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="3 3" />
									<XAxis
										dataKey="shortLabel"
										axisLine={false}
										tickLine={false}
										tick={{ fontSize: 12, fill: "#64748b", fontWeight: 600 }}
									/>
									<YAxis hide allowDecimals={false} />
									<Tooltip
										cursor={{ fill: "rgba(148, 163, 184, 0.12)" }}
										formatter={(value) => [`${value} PDFs`, "Count"]}
										labelFormatter={(_, payload) => payload?.[0]?.payload?.label || "Category"}
									/>
									<Bar dataKey="total" fill="#d8e3f6" radius={[10, 10, 0, 0]} maxBarSize={64} />
								</BarChart>
							</ResponsiveContainer>
						)}
					</div>
				</article>

				<article className="rounded-2xl border border-slate-200 bg-white p-5">
					<div className="mb-5 flex items-start justify-between gap-3">
						<div>
							<h2 className="text-xl font-semibold text-slate-900">Most Viewed Topics</h2>
							<p className="text-sm text-slate-500">Total reach by topic area</p>
						</div>

						<span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">
							Live Data
						</span>
					</div>

					<div className="space-y-4">
						{mostViewedTopics.length === 0 && (
							<p className="text-sm text-slate-500">No topic view analytics found.</p>
						)}
						{mostViewedTopics.map((topic) => (
							<div key={topic.title}>
								<div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
									<p className="font-medium text-slate-700">{topic.title}</p>
									<span className="font-semibold text-slate-500">{topic.views}</span>
								</div>

								<div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
									<div
										className="h-full rounded-full bg-blue-600"
										style={{ width: `${topic.percent}%` }}
									/>
								</div>
							</div>
						))}
					</div>
				</article>
			</section>

			<section className="rounded-2xl border border-slate-200 bg-white p-4 md:p-5">
				<div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
					<label className="flex h-11 w-full items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 md:max-w-xl">
						<Search className="h-4 w-4 text-slate-400" />
						<input
							type="search"
							value={searchTerm}
							onChange={(event) => {
								setSearchTerm(event.target.value);
								setCurrentPage(1);
							}}
							placeholder="Search books, guides, materials..."
							className="w-full border-none bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
						/>
					</label>

					{/* <button
						type="button"
						className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-semibold text-slate-700"
					>
						<Filter className="h-4 w-4" />
						Filter
					</button> */}
				</div>

				{isError && (
					<div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
						Failed to load materials. Please try again.
					</div>
				)}

				{isLoading && (
					<div className="rounded-2xl border border-slate-200 bg-white px-4 py-8 text-center text-sm text-slate-500">
						Loading materials...
					</div>
				)}

				{!isLoading && (
					<div className="overflow-x-auto rounded-xl border border-slate-200">
						<table className="min-w-full divide-y divide-slate-200">
							<thead className="bg-slate-50">
								<tr>
									<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
										Material Name
									</th>
									<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
										Category
									</th>
									<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
										Level
									</th>
									<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
										Upload Date
									</th>
									<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
										Views
									</th>
									<th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
										Actions
									</th>
								</tr>
							</thead>

							<tbody className="divide-y divide-slate-200 bg-white">
								{materials.map((item: AdminLibraryMaterial) => (
									<tr key={item.id} className="hover:bg-slate-50/80">
										<td className="px-4 py-4 text-sm font-semibold text-slate-800">
											<div className="flex items-center gap-3">
												<span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-rose-600">
													<FileText className="h-4 w-4" />
												</span>
												<span className="line-clamp-2">{item.title}</span>
											</div>
										</td>
										<td className="px-4 py-4 text-sm text-slate-600">{item.category?.category_name}</td>
										<td className="px-4 py-4 text-sm">
											<span
												className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ${getLevelTone(
													item.license_type,
												)}`}
											>
												{item.license_type}
											</span>
										</td>
										<td className="px-4 py-4 text-sm text-slate-600">{formatDate(item.created_at)}</td>
										<td className="px-4 py-4 text-sm font-semibold text-slate-700">{item.total_views}</td>
										<td className="px-4 py-4 text-right text-xl leading-none text-slate-400">...</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				)}

				{!isLoading && (
					<div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
						<p className="text-slate-500">
							Showing {materials.length} of {meta?.total ?? 0} PDFs
						</p>

						<div className="flex items-center gap-2">
							<button
								type="button"
								onClick={() => setCurrentPage(currentPage - 1)}
								disabled={!meta?.has_prev_page}
								className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 disabled:text-slate-400 disabled:opacity-50"
							>
								Previous
							</button>

							{Array.from({ length: meta?.last_page ?? 1 }, (_, i) => {
								const pageNum = i + 1;

								return (
									<button
										key={pageNum}
										type="button"
										onClick={() => setCurrentPage(pageNum)}
										className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
											currentPage === pageNum
												? "bg-blue-600 text-white"
												: "border border-slate-200 text-slate-600"
										}`}
									>
										{pageNum}
									</button>
								);
							})}

							<button
								type="button"
								onClick={() => setCurrentPage(currentPage + 1)}
								disabled={!meta?.has_next_page}
								className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 disabled:text-slate-400 disabled:opacity-50"
							>
								Next
							</button>
						</div>
					</div>
				)}
			</section>
		</div>
	);
}
