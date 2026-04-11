'use client';

import Link from "next/link";
import {
	Edit,
	FileText,
	Search,
	Upload,
	X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useGetCategoriesTopicsQuery } from "@/redux/features/api/admin/adminQuestionsApi";
import {
	useGetAdminLibraryMaterialsQuery,
	useUpdateAdminLibraryMaterialStatusMutation,
} from "@/redux/features/api/admin/adminLibraryApi";
import type { AdminLibraryMaterial } from "@/types/admin/adminLibraryTypes";

function getLevelTone(level: "RN" | "LPN") {
	if (level === "RN") {
		return "bg-blue-100 text-blue-700";
	}

	return "bg-indigo-100 text-indigo-700";
}

interface FilterState {
	license: string;
	category: string;
	topic: string;
	status: string;
}

const statusOptions = [
	{ value: "all", label: "All Statuses" },
	{ value: "active", label: "Active" },
	{ value: "inactive", label: "Inactive" },
];

export default function AllPDFsPage() {
	const [currentPage, setCurrentPage] = useState(1);
	const [searchTerm, setSearchTerm] = useState("");
	const [updatingStatusId, setUpdatingStatusId] = useState<string | null>(null);
	const [filters, setFilters] = useState<FilterState>({
		license: "all",
		category: "all",
		topic: "all",
		status: "all",
	});
	const limit = 10;

	const { data: categoriesTopicsData } = useGetCategoriesTopicsQuery();

	const selectedStatus: "true" | "false" | undefined =
		filters.status === "active"
			? "true"
			: filters.status === "inactive"
				? "false"
				: undefined;

	const queryParams = useMemo(
		() => ({
			page: currentPage,
			limit,
			search: searchTerm.trim(),
			license_type: filters.license === "all" ? undefined : filters.license,
			category_id: filters.category === "all" ? undefined : filters.category,
			topic_id: filters.topic === "all" ? undefined : filters.topic,
			status: selectedStatus,
			sort_by: "upload_date",
			sort_order: "DESC" as const,
		}),
		[currentPage, limit, searchTerm, filters.license, filters.category, filters.topic, selectedStatus],
	);

	const {
		data: materialsData,
		isLoading,
		isError,
		refetch,
	} = useGetAdminLibraryMaterialsQuery(queryParams, {
		refetchOnMountOrArgChange: true,
	});
    const [updateMaterialStatus] = useUpdateAdminLibraryMaterialStatusMutation();

	const materials = materialsData?.data ?? [];
	const meta = materialsData?.meta;

	const licenseOptions = useMemo(
		() => [
			{ value: "all", label: "All Licenses" },
			...((categoriesTopicsData?.data.licenses ?? []).map((license) => ({
				value: license.license_name,
				label: license.license_name,
			}))),
		],
		[categoriesTopicsData?.data.licenses],
	);

	const categoryOptions = useMemo(
		() => [
			{ value: "all", label: "All Categories" },
			...((categoriesTopicsData?.data.categories ?? []).map((category) => ({
				value: category.id,
				label: category.category_name,
			}))),
		],
		[categoriesTopicsData?.data.categories],
	);

	const topicOptions = useMemo(
		() => [
			{ value: "all", label: "All Topics" },
			...((categoriesTopicsData?.data.topics ?? []).map((topic) => ({
				value: topic.id,
				label: topic.topic_name,
			}))),
		],
		[categoriesTopicsData?.data.topics],
	);

	const hasActiveFilters = Object.values(filters).some((value) => value !== "all") || searchTerm;

	const handleFilterChange = (filterKey: keyof FilterState, value: string) => {
		setFilters((prev) => ({ ...prev, [filterKey]: value }));
		setCurrentPage(1);
	};

	const clearFilters = () => {
		setFilters({
			license: "all",
			category: "all",
			topic: "all",
			status: "all",
		});
		setSearchTerm("");
		setCurrentPage(1);
	};

	const handleToggleStatus = async (item: AdminLibraryMaterial) => {
		if (updatingStatusId) {
			return;
		}

		const currentIsActive =
			item.status === true || String(item.status).toLowerCase() === "true";
		const nextIsActive = !currentIsActive;

		try {
			setUpdatingStatusId(item.id);
			await updateMaterialStatus({ id: item.id, is_active: nextIsActive }).unwrap();
			await refetch();
		} finally {
			setUpdatingStatusId(null);
		}
	};

	const formatDate = (dateString: string) => {
		const date = new Date(dateString);
		return new Intl.DateTimeFormat("en-US", {
			year: "numeric",
			month: "short",
			day: "2-digit",
		}).format(date);
	};

	const formatFileSize = (bytes: string) => {
		const numBytes = parseInt(bytes, 10);
		if (numBytes < 1024) return `${numBytes} B`;
		if (numBytes < 1024 * 1024) return `${(numBytes / 1024).toFixed(1)} KB`;
		return `${(numBytes / (1024 * 1024)).toFixed(1)} MB`;
	};

	return (
		<div className="space-y-5">
			<section className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h1 className="text-2xl font-bold text-slate-900">PDF Library</h1>
					<p className="mt-1 text-sm text-slate-500">
						Manage and monitor clinical study materials for LPN and RN licenses.
					</p>
				</div>

					<Link
						href="/admin/library/upload-new-pdf"
						className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
					>
						<Upload className="h-4 w-4" />
						Upload New PDF
					</Link>
			</section>

			<section className="rounded-2xl border border-slate-200 bg-white p-4 md:p-5">
				<div className="mb-4 space-y-4">
					<div className="flex flex-wrap items-center justify-between gap-3">
						<div className="text-sm font-semibold text-slate-600">License</div>
						{hasActiveFilters && (
							<button
								type="button"
								onClick={clearFilters}
								className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
							>
								<X className="h-3 w-3" />
								Clear Filters
							</button>
						)}
					</div>

					<div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
						<select
							value={filters.license}
							onChange={(e) => handleFilterChange("license", e.target.value)}
							className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none"
						>
							{licenseOptions.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>

						<select
							value={filters.category}
							onChange={(e) => handleFilterChange("category", e.target.value)}
							className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none"
						>
							{categoryOptions.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>

						<select
							value={filters.topic}
							onChange={(e) => handleFilterChange("topic", e.target.value)}
							className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none"
						>
							{topicOptions.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>

						<select
							value={filters.status}
							onChange={(e) => handleFilterChange("status", e.target.value)}
							className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none"
						>
							{statusOptions.map((option) => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>
					</div>

					<label className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3">
						<Search className="h-4 w-4 text-slate-400" />
						<input
							type="search"
							value={searchTerm}
							onChange={(event) => {
								setSearchTerm(event.target.value);
								setCurrentPage(1);
							}}
							placeholder="Search file name, category, topic..."
							className="w-full border-none bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
						/>
					</label>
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
										File Name
									</th>
									<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
										License
									</th>
									<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
										Category
									</th>
									<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
										Topic
									</th>
									<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
										Size
									</th>
									<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
										Pages
									</th>
									<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
										Status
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
												<div className="min-w-0 max-w-[260px]">
													<p className="truncate" title={item.current_version.file_name}>
														{item.current_version.file_name}
													</p>
													<p className="truncate text-xs text-slate-500">{item.title}</p>
												</div>
											</div>
										</td>
										<td className="px-4 py-4 text-sm">
											<span
												className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold ${getLevelTone(
													item.license_type,
												)}`}
											>
												{item.license_type}
											</span>
										</td>
										<td className="px-4 py-4 text-sm text-slate-600">
											{item.category.category_name}
										</td>
										<td className="px-4 py-4 text-sm text-slate-600">{item.topic.topic_name}</td>
										<td className="px-4 py-4 text-sm text-slate-600">
											{formatFileSize(item.current_version.file_size_bytes)}
										</td>
										<td className="px-4 py-4 text-sm font-semibold text-slate-700">
											{item.current_version.page_count}
										</td>
										<td className="px-4 py-4 text-sm">
											<div className="flex items-center gap-2">
												<button
													type="button"
													onClick={() => handleToggleStatus(item)}
													disabled={updatingStatusId === item.id}
													className={`relative h-8 w-14 flex-shrink-0 rounded-full border border-transparent transition-all duration-200 ${
														item.status ? "bg-blue-600" : "bg-slate-300"
													} shadow-[inset_0_1px_2px_rgba(15,23,42,0.12)] disabled:cursor-not-allowed disabled:opacity-60`}
												>
													<span
														className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow-[0_2px_6px_rgba(15,23,42,0.22)] transition-transform duration-200 ${
															item.status ? "translate-x-6" : "translate-x-1"
														}`}
													/>
												</button>
												<span className="text-xs font-medium text-slate-500">
													{item.status ? "Active" : "Inactive"}
												</span>
											</div>
										</td>
										<td className="px-4 py-4 text-sm text-slate-600">
											{formatDate(item.created_at)}
										</td>
										<td className="px-4 py-4 text-sm font-semibold text-slate-700">
											{item.total_views}
										</td>
										<td className="px-4 py-4 text-right">
											<Link
												href={`/admin/library/${item.id}`}
												className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
											>
												<Edit className="h-3.5 w-3.5" />
												Edit
											</Link>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				)}

				{!isLoading && materials.length === 0 && (
					<div className="rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-8 text-center text-sm text-slate-500">
						No materials found. Try adjusting your filters or search term.
					</div>
				)}

				{!isLoading && (
					<div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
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
