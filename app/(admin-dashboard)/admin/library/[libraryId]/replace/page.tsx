'use client';

import Link from "next/link";
import { useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { AlertCircle, CloudUpload, FileText } from "lucide-react";
import { useReplaceAdminLibraryMaterialVersionMutation } from "@/redux/features/api/admin/adminLibraryApi";

export default function ReplaceLibraryVersionPage() {
  const router = useRouter();
  const params = useParams<{ libraryId: string }>();
  const libraryId = params?.libraryId;
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [replaceVersion, { isLoading: isReplacing }] = useReplaceAdminLibraryMaterialVersionMutation();

  const handleChooseFile = () => {
    fileInputRef.current?.click();
  };

  const applySelectedFile = (selectedFile: File | null) => {
    if (!selectedFile) {
      return;
    }

    if (selectedFile.type !== "application/pdf") {
      setErrorMessage("Only PDF files are allowed.");
      return;
    }

    const maxBytes = 50 * 1024 * 1024;
    if (selectedFile.size > maxBytes) {
      setErrorMessage("File size exceeds 50MB limit.");
      return;
    }

    setErrorMessage(null);
    setSuccessMessage(null);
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

  const handleReplace = async () => {
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!libraryId) {
      setErrorMessage("Invalid material id.");
      return;
    }

    if (!file) {
      setErrorMessage("Please select a PDF file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await replaceVersion({ id: libraryId, body: formData }).unwrap();
      setSuccessMessage(response.message || "Version replaced successfully.");
      router.push(`/admin/library/${libraryId}`);
    } catch {
      setErrorMessage("Could not replace version. Please try again.");
    }
  };

  return (
    <div className="space-y-6 pb-8">
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Replace PDF Version</h1>
          <p className="mt-1 text-sm text-slate-500">Upload a new PDF file to replace the current material version.</p>
        </div>

        <div className="text-sm font-medium text-slate-500">
          <Link href="/admin/library/all-pdfs" className="text-slate-500 hover:text-slate-700">
            Library
          </Link>
          <span className="mx-2">/</span>
          <span className="text-slate-800">Replace Version</span>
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
          className={`mt-5 cursor-pointer rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-colors ${
            isDragging
              ? "border-blue-500 bg-blue-50"
              : "border-slate-300 bg-slate-100"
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

          <p className="mt-4 text-3xl font-semibold text-slate-700 md:text-2xl">
            Drag and drop your PDF here, or {" "}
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
          <p className="mt-1 text-sm text-slate-400">Max file size: 50MB. Format: PDF only.</p>

          {file && (
            <p className="mt-3 text-sm font-medium text-slate-700">Selected file: {file.name}</p>
          )}
        </div>

        {errorMessage && (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
            <AlertCircle className="h-4 w-4" />
            {errorMessage}
          </div>
        )}

        {successMessage && (
          <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
            {successMessage}
          </div>
        )}
      </section>

      <section className="flex flex-wrap items-center justify-end gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <Link
          href={`/admin/library/${libraryId}`}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          Cancel
        </Link>

        <button
          type="button"
          onClick={handleReplace}
          disabled={isReplacing}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isReplacing ? "Replacing..." : "Replace Version"}
          <ReplaceIcon />
        </button>
      </section>
    </div>
  );
}

function ReplaceIcon() {
  return <FileText className="h-4 w-4" />;
}
