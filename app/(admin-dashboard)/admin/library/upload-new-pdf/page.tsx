'use client';

import Link from "next/link";
import {
	CloudUpload,
	FileBadge,
	FileText,
	Info,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useGetCategoriesTopicsQuery } from "@/redux/features/api/admin/adminQuestionsApi";

export default function UploadNewPDFPage() {
	const [licenseId, setLicenseId] = useState("");
	const [categoryId, setCategoryId] = useState("");
	const [topicId, setTopicId] = useState("");

	const { data: categoriesTopicsData, isLoading: isMetaLoading } = useGetCategoriesTopicsQuery();

	const licenseOptions = useMemo(
		() => categoriesTopicsData?.data.licenses ?? [],
		[categoriesTopicsData?.data.licenses],
	);

	const categoryOptions = useMemo(
		() => categoriesTopicsData?.data.categories ?? [],
		[categoriesTopicsData?.data.categories],
	);

	const topicOptions = useMemo(
		() => categoriesTopicsData?.data.topics ?? [],
		[categoriesTopicsData?.data.topics],
	);

	return (
		<div className="space-y-6 pb-8">
			<section className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm">
				<div>
					<h1 className="text-3xl font-bold tracking-tight text-slate-900">
						Upload New PDF to Library
					</h1>
					<p className="mt-1 text-sm text-slate-500">
						NursePrep Pro Admin Portal • Medical SaaS Asset Management
					</p>
				</div>

				<div className="flex items-center gap-2 text-sm font-medium text-slate-500">
					<Link href="/admin/library/all-pdfs" className="inline-flex items-center gap-2 text-blue-600">
						<FileBadge className="h-4 w-4" />
						PDF Library
					</Link>
					<span>/</span>
					<span className="text-slate-700">New Upload</span>
				</div>
			</section>

			<section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
				<div className="flex items-center gap-2 border-b border-slate-200 pb-4">
					<Info className="h-5 w-5 text-blue-600" />
					<h2 className="text-lg font-semibold text-slate-800">Metadata Information</h2>
				</div>

				<div className="mt-5 grid gap-6 xl:grid-cols-2">
					<div className="space-y-4">
						<div>
							<label className="mb-2 block text-sm font-medium text-slate-700">
								Select License (LPN/RN)
							</label>
							<select
								value={licenseId}
								onChange={(event) => setLicenseId(event.target.value)}
								disabled={isMetaLoading}
								className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-blue-500 disabled:cursor-not-allowed disabled:bg-slate-100"
							>
								<option value="">Choose a license</option>
								{licenseOptions.map((option) => (
									<option key={option.id} value={option.id}>
										{option.license_name}
									</option>
								))}
							</select>
						</div>

						<div>
							<label className="mb-2 block text-sm font-medium text-slate-700">
								Select Category
							</label>
							<select
								value={categoryId}
								onChange={(event) => setCategoryId(event.target.value)}
								disabled={isMetaLoading}
								className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-blue-500 disabled:cursor-not-allowed disabled:bg-slate-100"
							>
								<option value="">Choose a category</option>
								{categoryOptions.map((option) => (
									<option key={option.id} value={option.id}>
										{option.category_name}
									</option>
								))}
							</select>
						</div>

						<div>
							<label className="mb-2 block text-sm font-medium text-slate-700">Select Topic</label>
							<select
								value={topicId}
								onChange={(event) => setTopicId(event.target.value)}
								disabled={isMetaLoading}
								className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-blue-500 disabled:cursor-not-allowed disabled:bg-slate-100"
							>
								<option value="">Choose a topic</option>
								{topicOptions.map((option) => (
									<option key={option.id} value={option.id}>
										{option.topic_name}
									</option>
								))}
							</select>
						</div>
					</div>

					<div className="space-y-4">
						<div>
							<label className="mb-2 block text-sm font-medium text-slate-700">Document Title</label>
							<input
								type="text"
								placeholder="Enter descriptive title"
								className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-500"
							/>
						</div>

						<div>
							<label className="mb-2 block text-sm font-medium text-slate-700">Description</label>
							<textarea
								rows={5}
								placeholder="Brief summary of the content for search indexing"
								className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-500"
							/>
						</div>
					</div>
				</div>
			</section>

			<section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
				<div className="flex items-center gap-2 border-b border-slate-200 pb-4">
					<FileText className="h-5 w-5 text-blue-600" />
					<h2 className="text-lg font-semibold text-slate-800">File Upload</h2>
				</div>

				<div className="mt-5 rounded-2xl border-2 border-dashed border-blue-200 bg-slate-50 px-6 py-12 text-center">
					<div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm">
						<CloudUpload className="h-8 w-8" />
					</div>
					<p className="mt-4 text-base font-semibold text-slate-700">
						Drag and drop your PDF here, or <span className="text-blue-600">browse files</span>
					</p>
					<p className="mt-1 text-xs text-slate-400">Max file size: 50MB. Format: PDF only.</p>
				</div>

				
			</section>

			<section className="flex flex-wrap items-center justify-end gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
				<button
					type="button"
					className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
				>
					Cancel
				</button>

				<button
					type="button"
					className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
				>
					Confirm &amp; Save to Library
					<FileText className="h-4 w-4" />
				</button>
			</section>
		</div>
	);
}
