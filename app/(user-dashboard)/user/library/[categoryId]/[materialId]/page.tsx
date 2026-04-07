"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { Bookmark, CheckCircle2, ChevronLeft } from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";
import { useGetUserLibraryMaterialByIdQuery } from "@/redux/features/api/library/libraryApi";
import { useAppSelector } from "@/redux/store/hooks";
import { getCookie } from "@/utils/cookie";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

function clampProgress(value: number | null) {
  if (value === null) {
    return 0;
  }

  return Math.max(0, Math.min(100, value));
}

export default function LibraryMaterialDetailsPage() {
  const params = useParams<{ categoryId: string; materialId: string }>();
  const categoryId = Array.isArray(params.categoryId)
    ? params.categoryId[0]
    : params.categoryId;
  const materialId = Array.isArray(params.materialId)
    ? params.materialId[0]
    : params.materialId;

  const accessToken = useAppSelector((state) => state.auth.accessToken);
  const cookieToken = getCookie("accessToken");
  const hasToken = Boolean(accessToken || cookieToken);

  const { data, isLoading, isError, refetch } = useGetUserLibraryMaterialByIdQuery(materialId, {
    skip: !materialId || !hasToken,
  });

  const material = data?.data;
  const progress = clampProgress(material?.reading_progress ?? null);
  const [totalPages, setTotalPages] = useState(0);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const previewSrc = useMemo(() => {
    if (!material?.resource.file_url) {
      return "";
    }

    return `/api/library/preview?url=${encodeURIComponent(material.resource.file_url)}&name=${encodeURIComponent(material.resource.file_name)}`;
  }, [material?.resource.file_name, material?.resource.file_url]);

  const backLabel = material?.category?.name
    ? material.category.name
    : categoryId
      ? decodeURIComponent(categoryId).replace(/-/g, " ")
      : "Back to Library";

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-12 text-center text-sm text-slate-500">
        Loading material details...
      </div>
    );
  }

  if (isError || !material) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
        Could not load this material. Please try again.
        <button
          type="button"
          onClick={() => refetch()}
          className="ml-2 font-semibold underline"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-4 pb-8">
      <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_16px_40px_rgba(15,23,42,0.06)] md:p-6">
        <div className="mb-5 flex items-center justify-between">
          <Link
            href={`/user/library/${material.category.id || categoryId}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-blue-600"
          >
            <ChevronLeft className="h-4 w-4" />
            {backLabel}
          </Link>

          <Bookmark
            className={`h-5 w-5 ${material.is_saved ? "fill-blue-500 text-blue-500" : "text-slate-300"}`}
          />
        </div>

        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
          Reading Progress
        </div>
        <div className="mb-5 flex items-center gap-3">
          <div className="h-2 flex-1 rounded-full bg-slate-100">
            <div className="h-2 rounded-full bg-blue-600" style={{ width: `${progress}%` }} />
          </div>
          <span className="text-xs font-semibold text-blue-600">{progress}%</span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
          {previewSrc ? (
            <div className="bg-slate-100 p-3 md:p-4">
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

              {pdfError && (
                <p className="mt-2 text-sm text-red-600">
                  {pdfError}
                </p>
              )}
            </div>
          ) : (
            <div className="p-8 text-center text-sm text-slate-500">
              No PDF file available for preview.
            </div>
          )}
        </div>

        <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
          {material.title}
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600 md:text-base">
          {material.content.body || material.description || "No description available."}
        </p>

        <div className="mt-5 rounded-2xl bg-blue-50 px-4 py-3 text-sm leading-6 text-blue-900">
          <div className="text-xs font-bold uppercase tracking-wide text-blue-600">Clinical Pearl</div>
          <p className="mt-1">
            {material.content.clinical_pearls[0] || "Review this material carefully and focus on high-yield points before marking complete."}
          </p>
        </div>

        {material.actions.mark_as_complete_supported && (
          <div className="mt-6 flex justify-end">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
            >
              Mark as Complete
              <CheckCircle2 className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
