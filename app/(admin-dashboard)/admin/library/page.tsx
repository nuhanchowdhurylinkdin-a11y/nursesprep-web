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
import { useGetAdminLibraryMaterialsQuery } from "@/redux/features/api/admin/adminLibraryApi";
import type { AdminLibraryMaterial } from "@/types/admin/adminLibraryTypes";

const stats = [
	{
		title: "Total PDFs",
		value: "154",
		subtitle: "+12 this month",
		icon: FileText,
	},
	{
		title: "LPN Materials",
		value: "68",
		subtitle: "44% of total library",
		icon: GraduationCap,
	},
	{
		title: "RN Materials",
		value: "86",
		subtitle: "56% of total library",
		icon: BookOpen,
	},
	{
		title: "Total Views",
		value: "12.4k",
		subtitle: "+8% from last week",
		icon: Eye,
	},
] as const;

const categoryDistribution = [
	{ label: "Pharm", value: 48 },
	{ label: "Pediatrics", value: 38 },
	{ label: "Maternity", value: 72 },
	{ label: "Surgical", value: 28 },
	{ label: "Mental Health", value: 84 },
	{ label: "Ethics", value: 58 },
] as const;

const mostViewedTopics = [
	{ title: "Drug Calculation", views: "3,240 views", percent: 100 },
	{ title: "Fluid & Electrolytes", views: "2,890 views", percent: 89 },
	{ title: "Wound Care", views: "1,950", percent: 64 },
	{ title: "IV Therapy", views: "1,420 views", percent: 49 },
] as const;



function getLevelTone(level: "RN" | "LPN") {
	if (level === "RN") {
		return "bg-blue-100 text-blue-700";
	}

	return "bg-indigo-100 text-indigo-700";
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

	const materials = materialsData?.data ?? [];
	const meta = materialsData?.meta;

	const categoryOptions = useMemo(
		() => [
			{ value: "all", label: "All Categories" },
			...categoryDistribution.map((category) => ({
				value: category.label,
				label: category.label,
			})),
		],
		[],
	);

	const filteredCategoryDistribution = useMemo(() => {
		if (selectedCategory === "all") {
			return categoryDistribution;
		}

		return categoryDistribution.filter((category) => category.label === selectedCategory);
	}, [selectedCategory]);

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

					<div className="mt-8 flex h-[220px] items-end justify-between gap-4">
						{filteredCategoryDistribution.map((item) => (
							<div key={item.label} className="flex flex-1 flex-col items-center gap-3">
								<div className="w-full rounded-xl bg-blue-50/90" style={{ height: `${item.value}%` }} />
								<span className="text-xs font-medium text-slate-500">{item.label}</span>
							</div>
						))}
					</div>
				</article>

				<article className="rounded-2xl border border-slate-200 bg-white p-5">
					<div className="mb-5 flex items-start justify-between gap-3">
						<div>
							<h2 className="text-xl font-semibold text-slate-900">Most Viewed Topics</h2>
							<p className="text-sm text-slate-500">Total reach by topic area</p>
						</div>

						<button
							type="button"
							className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600"
						>
							This Month
						</button>
					</div>

					<div className="space-y-4">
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
										<td className="px-4 py-4 text-sm text-slate-600">{item.category.category_name}</td>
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
