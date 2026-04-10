"use client";

import { CheckCircle2, Loader2, X } from "lucide-react";

interface UploadProgressModalProps {
  isOpen: boolean;
  progress: number;
  status: "uploading" | "processing" | "completed" | "error";
  fileName: string;
  onClose: () => void;
}

export function UploadProgressModal({
  isOpen,
  progress,
  status,
  fileName,
  onClose,
}: UploadProgressModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-800">Analyzing Question Bank</h3>
          {status === "completed" || status === "error" ? (
            <button
              onClick={onClose}
              className="p-1 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X size={18} className="text-slate-400" />
            </button>
          ) : null}
        </div>

        {/* Content */}
        <div className="p-8 flex flex-col items-center text-center">
          {/* Icon */}
          <div className="mb-6 relative">
            {status === "completed" ? (
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500 scale-110 transition-transform">
                <CheckCircle2 size={32} />
              </div>
            ) : status === "error" ? (
              <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center text-red-500">
                <X size={32} />
              </div>
            ) : (
              <div className="relative w-16 h-16">
                <svg className="w-16 h-16 -rotate-90">
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="transparent"
                    className="text-slate-100"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="transparent"
                    strokeDasharray={175.9}
                    strokeDashoffset={175.9 - (175.9 * progress) / 100}
                    className="text-primary transition-all duration-500 ease-out"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-bold text-slate-800">{progress}%</span>
                </div>
              </div>
            )}
          </div>

          <p className="text-sm font-semibold text-slate-800 mb-1">
            {status === "uploading" && "Uploading to server..."}
            {status === "processing" && "Processing question bank..."}
            {status === "completed" && "Import Successful!"}
            {status === "error" && "Upload Failed"}
          </p>
          <p className="text-xs text-slate-400 mb-6 truncate max-w-xs">{fileName}</p>

          {/* Progress Bar */}
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-4">
            <div
              className={`h-full transition-all duration-500 ease-out ${
                status === "completed" ? "bg-emerald-500" : status === "error" ? "bg-red-500" : "bg-primary"
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            {status !== "completed" && status !== "error" && (
              <>
                <Loader2 size={12} className="animate-spin text-primary" />
                <span>Please do not close this window</span>
              </>
            )}
            {status === "completed" && (
              <span className="text-emerald-500">All questions have been imported correctly.</span>
            )}
            {status === "error" && (
              <span className="text-red-500">An error occurred during the process.</span>
            )}
          </div>
        </div>

        {/* Action Button */}
        {status === "completed" && (
          <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-center">
            <button
              onClick={onClose}
              className="w-full cursor-pointer bg-white border border-slate-200 text-slate-700 font-semibold py-2 rounded-xl hover:bg-slate-50 transition-colors shadow-sm"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
