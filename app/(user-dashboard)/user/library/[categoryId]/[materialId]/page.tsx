"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { Bookmark, CheckCircle2, ChevronLeft } from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";
import toast from "react-hot-toast";
import {
  useCompleteMaterialMutation,
  useGetUserLibraryMaterialByIdQuery,
} from "@/redux/features/api/library/libraryApi";
import { useAppSelector } from "@/redux/store/hooks";
import { getCookie } from "@/utils/cookie";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

function clampProgress(value: number | null | undefined) {
  if (value === null || value === undefined) {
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
  const progress = clampProgress(material?.reading_progress?.progress_percentage);
  const [totalPages, setTotalPages] = useState(0);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [isMarkedComplete, setIsMarkedComplete] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const [completeMaterial, { isLoading: isCompleting }] = useCompleteMaterialMutation();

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

  const isCompletedFromApi =
    Boolean(material?.is_completed) || material?.reading_progress?.status === "completed";
  const isCompleted = isCompletedFromApi || isMarkedComplete;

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

  const handleMarkComplete = async () => {
    if (isCompleted || isCompleting) {
      return;
    }

    try {
      await completeMaterial(material.id).unwrap();
      setIsMarkedComplete(true);
      setIsConfirmOpen(false);
      toast.success("Material marked as complete.");
    } catch (error) {
      toast.error("Could not mark this material as complete.");
      console.error("Could not mark material as complete:", error);
    }
  };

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

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => {
              if (!isCompleted && !isCompleting) {
                setIsConfirmOpen(true);
              }
            }}
            disabled={isCompleted || isCompleting}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isCompleted ? "Completed" : isCompleting ? "Completing..." : "Mark as Complete"}
            <CheckCircle2 className="h-4 w-4" />
          </button>
        </div>

        {isConfirmOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">
              <h3 className="text-lg font-semibold text-slate-900">Mark This Material as Complete?</h3>
              <p className="mt-2 text-sm text-slate-500">
                This will update your progress for this material.
              </p>

              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsConfirmOpen(false)}
                  disabled={isCompleting}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleMarkComplete}
                  disabled={isCompleting}
                  className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isCompleting ? "Completing..." : "Confirm"}
                </button>
              </div>
            </div>
          </div>
        )}
        
      </div>
    </div>
  );
}
