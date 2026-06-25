'use client';

import Link from "next/link";
import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { Ban, Download, Replace } from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";
import {
  useGetAdminLibraryMaterialByIdQuery,
  useRestoreAdminLibraryMaterialVersionMutation,
  useUpdateAdminLibraryMaterialStatusMutation,
} from "@/redux/features/api/admin/adminLibraryApi";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

function formatDate(dateString: string) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(date);
}

export default function AdminLibraryMaterialDetailPage() {
  const params = useParams<{ libraryId: string }>();
  const libraryId = params?.libraryId;
  const [totalPages, setTotalPages] = useState(0);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [restoringVersionId, setRestoringVersionId] = useState<string | null>(null);

  const { data, isLoading, isError, refetch } = useGetAdminLibraryMaterialByIdQuery(libraryId || "", {
    skip: !libraryId,
    refetchOnMountOrArgChange: true,
  });
  const [updateMaterialStatus, { isLoading: isUpdatingStatus }] = useUpdateAdminLibraryMaterialStatusMutation();
  const [restoreVersion] = useRestoreAdminLibraryMaterialVersionMutation();

  const material = data?.data;
  const previewSrc = useMemo(() => {
    if (!material?.current_version.file_url) {
      return "";
    }

    return `/api/library/preview?url=${encodeURIComponent(material.current_version.file_url)}&name=${encodeURIComponent(material.current_version.file_name)}`;
  }, [material?.current_version.file_name, material?.current_version.file_url]);

  const isActive = Boolean(material?.status);

  const handleToggleMaterialStatus = async () => {
    if (!libraryId || isUpdatingStatus) {
      return;
    }

    try {
      await updateMaterialStatus({
        id: libraryId,
        is_active: !isActive,
      }).unwrap();
      refetch();
    } catch (error) {
      console.error("Could not update material status:", error);
    }
  };

  const handleRestoreVersion = async (versionId: string) => {
    if (!libraryId || !versionId || restoringVersionId) {
      return;
    }

    try {
      setRestoringVersionId(versionId);
      await restoreVersion({ libraryId, versionId }).unwrap();
      refetch();
    } catch (error) {
      console.error("Could not restore material version:", error);
    } finally {
      setRestoringVersionId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white px-5 py-10 text-center text-sm text-slate-500">
        Loading material details...
      </div>
    );
  }

  if (isError || !material) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600">
        Could not load material details.
      </div>
    );
  }

  return (
    <div className="space-y-5 pb-8">
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div className="text-sm font-medium text-slate-500">
          <Link href="/admin" className="text-slate-500 hover:text-slate-700">
            Admin
          </Link>
          <span className="mx-2">/</span>
          <Link href="/admin/library/all-pdfs" className="text-slate-500 hover:text-slate-700">
            Library
          </Link>
          <span className="mx-2">/</span>
          <span className="text-slate-800">{material.current_version.file_name}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleMaterialStatus}
            disabled={isUpdatingStatus}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
              isActive
                ? "border border-rose-200 bg-rose-50 text-rose-600"
                : "border border-emerald-200 bg-emerald-50 text-emerald-700"
            }`}
          >
            <Ban className="h-4 w-4" />
            {isUpdatingStatus ? "Updating..." : isActive ? "Disable Material" : "Enable Material"}
          </button>
          <Link
            href={`/admin/library/${libraryId}/replace`}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
          >
            <Replace className="h-4 w-4" />
            Replace with New Version
          </Link>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_280px]">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">{material.title}</h1>
          <p className="mt-2 text-sm text-slate-500">
            Resource ID: {material.id.slice(0, 8).toUpperCase()} • Created by {material.created_by.fullName}
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Category</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {material.category?.category_name || "N/A"}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Topic</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {material.topic?.topic_name || "N/A"}
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
            {previewSrc ? (
              <div className="overflow-auto rounded-xl bg-white p-2 md:p-4">
                <Document
                  file={previewSrc}
                  loading={<p className="py-10 text-sm text-slate-500">Loading PDF...</p>}
                  onLoadSuccess={({ numPages }) => {
                    setTotalPages(numPages);
                    setPdfError(null);
                  }}
                  onLoadError={() => {
                    setPdfError("Could not render this PDF in the viewer.");
                  }}
                >
                  <div className="space-y-3">
                    {Array.from({ length: totalPages }, (_, index) => (
                      <div key={index + 1} className="flex justify-center">
                        <Page pageNumber={index + 1} width={900} renderAnnotationLayer renderTextLayer />
                      </div>
                    ))}
                  </div>
                </Document>
              </div>
            ) : (
              <div className="rounded-xl bg-white p-8 text-center text-sm text-slate-500">
                No PDF file available for preview.
              </div>
            )}

            {pdfError && (
              <p className="mt-2 text-sm text-red-600">{pdfError}</p>
            )}
          </div>
        </article>

        <aside className="space-y-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-800">Engagement</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs font-medium text-slate-400">Total Downloads</p>
                <p className="text-4xl font-bold text-slate-900">{material.engagement.total_downloads}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">Total Views</p>
                <p className="text-4xl font-bold text-slate-900">{material.engagement.total_views}</p>
              </div>
            </div>

            {/* <div className="mt-4 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Top Interested Users</p>
              {material.engagement.top_interested_users.length === 0 && (
                <p className="text-sm text-slate-500">No engagement users yet.</p>
              )}
              {material.engagement.top_interested_users.map((user) => (
                <div key={user.id} className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 px-3 py-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-800">{user.fullName}</p>
                    <p className="text-xs text-slate-500">{user.role || "User"}</p>
                  </div>
                  <span className="text-xs text-slate-500">{user.downloads ?? user.views ?? 0}</span>
                </div>
              ))}
            </div> */}

            {/* <button
              type="button"
              className="mt-4 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700"
            >
              View Detailed Report
            </button> */}
          </section>

          {/* <section className="rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-700">
            <div className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
              <p>
                This document is scheduled for clinical accuracy review on Dec 15, 2024.
              </p>
            </div>
          </section> */}
        </aside>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold text-slate-900">Version History</h2>
          <span className="text-xs font-medium text-slate-400">Auto-archived after 12 months</span>
        </div>

        <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200">
          {material.versions.map((version) => (
            <div key={version.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-800">
                  v{version.version_no}
                  {version.is_active_version ? " (Latest)" : ""}
                </p>
                <p className="text-xs text-slate-500">Uploaded {formatDate(version.created_at)} by {version.uploaded_by.fullName}</p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={version.file_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-600"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
                {!version.is_active_version && (
                  <button
                    type="button"
                    onClick={() => handleRestoreVersion(version.id)}
                    disabled={Boolean(restoringVersionId)}
                    className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600"
                  >
                    {restoringVersionId === version.id ? "Restoring..." : "Restore"}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
