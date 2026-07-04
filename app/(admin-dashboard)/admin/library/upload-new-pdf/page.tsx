'use client';

import Link from "next/link";
import {
	AlertCircle,
	CloudUpload,
	FileBadge,
	FileText,
	Info,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useGetCategoriesTopicsQuery } from "@/redux/features/api/admin/adminQuestionsApi";
import { useUploadAdminLibraryMaterialMutation } from "@/redux/features/api/admin/adminLibraryApi";

export default function UploadNewPDFPage() {
	const router = useRouter();
	const fileInputRef = useRef<HTMLInputElement | null>(null);

	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");
	const [licenseType, setLicenseType] = useState("");
	const [categoryId, setCategoryId] = useState("");
	const [topicId, setTopicId] = useState("");
	const [file, setFile] = useState<File | null>(null);
	const [isDragging, setIsDragging] = useState(false);
	const [submitError, setSubmitError] = useState<string | null>(null);
	const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

	const { data: categoriesTopicsData, isLoading: isMetaLoading } = useGetCategoriesTopicsQuery();
	const [uploadMaterial, { isLoading: isUploading }] = useUploadAdminLibraryMaterialMutation();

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

	const handleChooseFile = () => {
		fileInputRef.current?.click();
	};

	const applySelectedFile = (selectedFile: File | null) => {
		if (!selectedFile) {
			return;
		}

		if (selectedFile.type !== "application/pdf") {
			setSubmitError("Only PDF files are allowed.");
			return;
		}

		const maxBytes = 50 * 1024 * 1024;
		if (selectedFile.size > maxBytes) {
			setSubmitError("File size exceeds 50MB limit.");
			return;
		}

		setSubmitError(null);
		setFile(selectedFile);
	};

	const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const selectedFile = event.target.files?.[0] ?? null;
		applySelectedFile(selectedFile);
	};

	const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
		event.preventDefault();
		setIsDragging(true);
	};

	const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
		event.preventDefault();
		setIsDragging(false);
	};

	const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
		event.preventDefault();
		setIsDragging(false);
		const droppedFile = event.dataTransfer.files?.[0] ?? null;
		applySelectedFile(droppedFile);
	};

	const handleSubmit = async () => {
		setSubmitError(null);
		setSubmitSuccess(null);

		if (!title.trim() || !description.trim() || !licenseType || !categoryId || !file) {
			setSubmitError("Please complete all fields and select a PDF file.");
			return;
		}

		const formData = new FormData();
		formData.append("title", title.trim());
		formData.append("description", description.trim());
		formData.append("license_type", licenseType);
		formData.append("category_id", categoryId);
		if (topicId) {
			formData.append("topic_id", topicId);
		}
		formData.append("file", file);

		try {
			const response = await uploadMaterial(formData).unwrap();
			setSubmitSuccess(response.message || "PDF uploaded successfully.");
			router.push("/admin/library/all-pdfs");
		} catch {
			setSubmitError("Upload failed. Please try again.");
		}
	};

	return (
		<div className="space-y-6 pb-8">
			<section className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm">
				<div>
					<h1 className="text-3xl font-bold tracking-tight text-slate-900">
						Upload New PDF to Library
					</h1>
					<p className="mt-1 text-sm text-slate-500">
						Nurse Prep Admin Portal • Medical SaaS Asset Management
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
								value={licenseType}
								onChange={(event) => setLicenseType(event.target.value)}
								disabled={isMetaLoading}
								className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-blue-500 disabled:cursor-not-allowed disabled:bg-slate-100"
							>
								<option value="">Choose a license</option>
								{licenseOptions.map((option) => (
									<option key={option.id} value={option.license_name}>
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

						{/* <div>
							<label className="mb-2 block text-sm font-medium text-slate-700">Select Topic (Optional)</label>
							<select
								value={topicId}
								onChange={(event) => setTopicId(event.target.value)}
								disabled={isMetaLoading}
								className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-blue-500 disabled:cursor-not-allowed disabled:bg-slate-100"
							>
								<option value="">Choose a topic (optional)</option>
								{topicOptions.map((option) => (
									<option key={option.id} value={option.id}>
										{option.topic_name}
									</option>
								))}
							</select>
						</div> */}
					</div>

					<div className="space-y-4">
						<div>
							<label className="mb-2 block text-sm font-medium text-slate-700">Document Title</label>
							<input
								type="text"
								value={title}
								onChange={(event) => setTitle(event.target.value)}
								placeholder="Enter descriptive title"
								className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-500"
							/>
						</div>

						<div>
							<label className="mb-2 block text-sm font-medium text-slate-700">Description</label>
							<textarea
								rows={5}
								value={description}
								onChange={(event) => setDescription(event.target.value)}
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

				<div
					onClick={handleChooseFile}
					onDragOver={handleDragOver}
					onDragLeave={handleDragLeave}
					onDrop={handleDrop}
					className={`mt-5 rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-colors ${
						isDragging
							? "border-blue-500 bg-blue-50"
							: "border-blue-200 bg-slate-50"
					}`}
				>
					<input
						ref={fileInputRef}
						type="file"
						accept="application/pdf"
						onChange={handleFileChange}
						className="hidden"
					/>
					<div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm">
						<CloudUpload className="h-8 w-8" />
					</div>
					<p className="mt-4 text-base font-semibold text-slate-700">
						Drag and drop your PDF here, or{" "}
						<button
							type="button"
							onClick={(event) => {
								event.stopPropagation();
								handleChooseFile();
							}}
							className="font-semibold text-blue-600"
						>
							browse files
						</button>
					</p>
					<p className="mt-1 text-xs text-slate-400">Max file size: 50MB. Format: PDF only.</p>
					{file && (
						<p className="mt-3 text-sm font-medium text-slate-700">Selected file: {file.name}</p>
					)}
				</div>

				{submitError && (
					<div className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
						<AlertCircle className="h-4 w-4" />
						{submitError}
					</div>
				)}

				{submitSuccess && (
					<div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
						{submitSuccess}
					</div>
				)}
			</section>

			<section className="flex flex-wrap items-center justify-end gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
				<Link
					href="/admin/library/all-pdfs"
					className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
				>
					Cancel
				</Link>

				<button
					type="button"
					onClick={handleSubmit}
					disabled={isUploading}
					className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
				>
					{isUploading ? "Saving..." : "Confirm & Save to Library"}
					<FileText className="h-4 w-4" />
				</button>
			</section>
		</div>
	);
}
