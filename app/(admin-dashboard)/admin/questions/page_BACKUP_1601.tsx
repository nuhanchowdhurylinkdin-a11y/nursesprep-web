"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import {  Search, Pencil, FileUp, Loader2, Trash2, Settings } from "lucide-react";
import { Dropdown } from "@/components/ui/Dropdown";
import { LicenseBadge } from "@/components/ui/badge/LicenseBadge";
import { Pagination } from "@/components/ui/Pagination";
import { DiffBadge } from "@/components/ui/badge/DiffBadge";
import { 
  useGetQuestionsQuery, 
  useGetCategoriesTopicsQuery, 
  useUploadQuestionsMutation 
} from "@/redux/features/api/admin/adminQuestionsApi";
import {
  useDeleteQuestionMutation,
  useBulkDeleteQuestionsMutation,
  useDeleteAllQuestionsMutation,
} from "@/redux/features/api/admin/adminQuestionsDeleteApi";
import toast from "react-hot-toast";
import { getSocket } from "@/utils/socket";
import { UploadProgressModal } from "@/components/ui/modal/UploadProgressModal";
import { ConfirmationModal } from "@/components/ui/modal/ConfirmationModal";

export default function QuestionLibraryPage() {
  const [search, setSearch] = useState("");
  const [licenseFilter, setLicenseFilter] = useState("All Licenses");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [diffFilter, setDiffFilter] = useState("All Difficulties");
  const [page, setPage] = useState(1);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: "",
    message: "",
    onConfirm: () => {},
  });
  const closeModal = () => setModalConfig((prev) => ({ ...prev, isOpen: false }));

  const [uploadState, setUploadState] = useState<{
    isOpen: boolean;
    progress: number;
    status: "uploading" | "processing" | "completed" | "error";
    fileName: string;
  }>({
    isOpen: false,
    progress: 0,
    status: "uploading",
    fileName: "",
  });

  const { data: qData, isLoading, isError , refetch } = useGetQuestionsQuery({
    page,
    limit: 10,
    license: licenseFilter === "All Licenses" ? undefined : licenseFilter,
    category: categoryFilter === "All Categories" ? undefined : categoryFilter,
    difficulty: diffFilter === "All Difficulties" ? undefined : diffFilter,
  });

  const { data: filterData } = useGetCategoriesTopicsQuery();
  const [uploadQuestions, { isLoading: isUploading }] = useUploadQuestionsMutation();
  const [deleteQuestion, { isLoading: isDeleting }] = useDeleteQuestionMutation();
  const [bulkDeleteQuestions, { isLoading: isBulkDeleting }] = useBulkDeleteQuestionsMutation();
  const [deleteAllQuestions, { isLoading: isDeletingAll }] = useDeleteAllQuestionsMutation();

  const questions = qData?.data || [];
  const meta = qData?.meta;

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(questions.map((q) => q.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleDeleteOne = (id: string) => {
    setModalConfig({
      isOpen: true,
      title: "Delete Question",
      message: "Are you sure you want to delete this question? This action cannot be undone.",
      onConfirm: async () => {
        try {
          await deleteQuestion(id).unwrap();
          toast.success("Question deleted successfully.");
          setSelectedIds((prev) => prev.filter((i) => i !== id));
          refetch();
        } catch (error: any) {
          toast.error(error?.data?.message || "Failed to delete question.");
        } finally {
          closeModal();
        }
      },
    });
  };

  const handleBulkDelete = () => {
    setModalConfig({
      isOpen: true,
      title: "Delete Selected",
      message: `Are you sure you want to delete ${selectedIds.length} selected questions?`,
      onConfirm: async () => {
        try {
          await bulkDeleteQuestions({ ids: selectedIds }).unwrap();
          toast.success("Questions deleted successfully.");
          setSelectedIds([]);
          refetch();
        } catch (error: any) {
          toast.error(error?.data?.message || "Failed to delete questions.");
        } finally {
          closeModal();
        }
      },
    });
  };

  const handleDeleteAll = () => {
    setModalConfig({
      isOpen: true,
      title: "Delete All Questions",
      message: "Are you sure you want to delete ALL questions? This action is irreversible and will empty your question bank.",
      onConfirm: async () => {
        try {
          await deleteAllQuestions().unwrap();
          toast.success("All questions have been deleted.");
          setSelectedIds([]);
          refetch();
        } catch (error: any) {
          toast.error(error?.data?.message || "Failed to delete all questions.");
        } finally {
          closeModal();
        }
      },
    });
  };

  const handleFileUpload = async (
  e: React.ChangeEvent<HTMLInputElement>
) => {
  const file = e.target.files?.[0];
  if (!file) return;

  if (file.type !== "text/csv" && !file.name.endsWith(".csv")) {
    toast.error("Please upload only CSV files.");
    return;
  }

  // Open modal immediately
  setUploadState({
    isOpen: true,
    progress: 0,
    status: "uploading",
    fileName: file.name,
  });

  const socket = getSocket();

  try {
    const formData = new FormData();
    formData.append("file", file);

    /**
     * Create temporary unique listener
     * before upload starts
     */

    let uploadCompleted = false;

    // Temporary generic listener
    const tempListener = (data: any) => {
      console.log("Temp progress:", data);

      uploadCompleted = true;

      setUploadState((prev) => ({
        ...prev,
        progress: data.progress,
        status:
          data.progress === 100 ? "completed" : "processing",
      }));
    };

    socket.on("upload_progress", tempListener);

    const res = await uploadQuestions(formData).unwrap();

    const userId = res?.data?.userId;

    socket.off("upload_progress", tempListener);

    const eventName = `upload_progress_${userId}`;

    const onProgress = (progressData: any) => {
      console.log("Progress:", progressData);

      uploadCompleted = true;

      setUploadState((prev) => ({
        ...prev,
        progress: progressData.progress,
        status:
          progressData.progress === 100
            ? "completed"
            : "processing",
      }));

      if (progressData.progress === 100) {
        socket.off(eventName, onProgress);

        refetch();
      }
    };

    socket.on(eventName, onProgress);

    /**
     * Fallback for tiny files
     * If no event arrives quickly,
     * auto-complete UI
     */
    setTimeout(() => {
      if (!uploadCompleted) {
        setUploadState((prev) => ({
          ...prev,
          progress: 100,
          status: "completed",
        }));

        refetch();
      }
    }, 1500);

    toast.success("Upload started successfully.");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  } catch (err: any) {
    setUploadState((prev) => ({
      ...prev,
      status: "error",
    }));

    toast.error(
      err?.data?.message || "Failed to upload questions."
    );
  }
};

  return (
    <div className="mx-auto flex flex-col gap-5 pb-6">
      <UploadProgressModal 
        isOpen={uploadState.isOpen} 
        onClose={() => setUploadState(prev => ({ ...prev, isOpen: false }))}
        progress={uploadState.progress}
        status={uploadState.status}
        fileName={uploadState.fileName}
      />
      <ConfirmationModal
        isOpen={modalConfig.isOpen}
        title={modalConfig.title}
        message={modalConfig.message}
        onConfirm={modalConfig.onConfirm}
        onCancel={closeModal}
        isLoading={isDeleting || isBulkDeleting || isDeletingAll}
      />
      {/* ── Header ── */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Question Library</h1>
          <p className="text-sm text-slate-400 mt-0.5">Manage, filter, and monitor performance of the medical question bank.</p>
        </div>
        <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept=".csv" 
              onChange={handleFileUpload}
            />
            {selectedIds.length > 0 && (
              <button
                onClick={handleBulkDelete}
                disabled={isBulkDeleting}
                className="flex items-center gap-2 text-sm font-semibold text-red-600 bg-red-50 border border-red-200 hover:bg-red-100 px-4 py-2.5 rounded-xl transition-all shadow-sm disabled:opacity-50"
              >
                {isBulkDeleting ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                Delete Selected ({selectedIds.length})
              </button>
            )}
            <button
              onClick={handleDeleteAll}
              disabled={isDeletingAll || questions.length === 0}
              className="flex items-center gap-2 text-sm font-semibold text-white bg-red-500 hover:bg-red-600 px-4 py-2.5 rounded-xl transition-all shadow-sm disabled:opacity-50"
            >
              {isDeletingAll ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
              Delete All
            </button>
            <Link
              href="/admin/questions-management"
              className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:border-blue-300 hover:text-primary px-4 py-2.5 rounded-xl transition-all shadow-sm"
            >
              <Settings size={14} />
              Questions Management
            </Link>
            <button 
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:border-blue-300 hover:text-primary px-4 py-2.5 rounded-xl transition-all shadow-sm disabled:opacity-50"
            >
              {isUploading ? <Loader2 size={14} className="animate-spin" /> : <FileUp size={14} />}
              {isUploading ? "Uploading..." : "Upload Question Bank"}
            </button>
        </div>
      </div>

      {/* ── Filters ── */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          {/* Search */}
          <div className="col-span-2 md:col-span-2 flex flex-col gap-2">
            <label className="text-xs font-semibold  text-slate-400 uppercase tracking-wider">Search</label>
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search ID or Keyword"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-3  text-xs text-slate-700 bg-gray-100 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-400 transition-all"
              />
            </div>
          </div>
          <Dropdown className="w-fit col-span-2 md:col-span-1" label="License" value={licenseFilter} options={["All Licenses", "RN", "LPN"]} onChange={setLicenseFilter} />
          <Dropdown 
            className="w-fit col-span-2 md:col-span-1" 
            label="Category" 
            value={categoryFilter} 
            options={["All Categories", ...(filterData?.data?.categories.map(c => c.category_name) || [])]} 
            onChange={setCategoryFilter} 
          />
          <Dropdown 
            className="w-fit " 
            label="Difficulty" 
            value={diffFilter} 
            options={["All Difficulties", ...(filterData?.data?.difficulties.map(d => d.level_name) || [])]} 
            onChange={setDiffFilter} 
          />
          {/* <Dropdown className="w-fit " label="Status" value={statusFilter} options={["All", "Active", "Disabled"]} onChange={setStatusFilter} /> */}
        </div>
      </div>

      {/* ── Table ── */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
         <div className="overflow-x-auto"> 
          <div className="min-w-[950px]">
          {/* Header */}
        <div className="grid grid-cols-[auto_1fr_0.7fr_1.8fr_1.2fr_1.2fr_auto] gap-3 px-5 py-3 border-b border-slate-100 items-center">
          <input
            type="checkbox"
            checked={questions.length > 0 && selectedIds.length === questions.length}
            onChange={handleSelectAll}
            className="rounded border-slate-300 w-3.5 h-3.5"
          />
          {["Question ID", "License", "Category", "Topic", "Difficulty", "Actions"].map((h) => (
            <p key={h} className="text-xs font-bold text-blue-500 uppercase tracking-wider ">{h}</p>
          ))}
        </div>

        {/* Rows */}
        <div className="divide-y divide-slate-50 ">
          {isLoading ? (
            <div className="px-5 py-10 text-center text-sm text-slate-400">Loading questions...</div>
          ) : questions.length === 0 ? (
            <div className="px-5 py-10 text-center text-sm text-slate-400">No questions match your filters.</div>
          ) : (
            questions.map((q) => {
              return (
                <div
                  key={q.id}
                  className={`grid grid-cols-[auto_1fr_0.7fr_1.8fr_1.2fr_1.2fr_auto] gap-3 items-center px-5 py-3.5 hover:bg-slate-50/60 transition-colors ${!q.status ? "opacity-50" : ""}`}
                >
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(q.id)}
                    onChange={() => handleSelectOne(q.id)}
                    className="rounded border-slate-300 w-3.5 h-3.5"
                  />
                  <span className="text-xs font-bold text-slate-800">{q.question_id}</span>
                  {q.license ? <LicenseBadge type={q.license.license_name} /> : <span className="text-xs text-slate-400">N/A</span>}
                  <span className="text-xs text-slate-600 truncate ">{q.category?.category_name || "N/A"}</span>
                  <span className="text-xs text-slate-600">{q.topic?.topic_name || "N/A"}</span>
                  {q.difficulty ? <DiffBadge level={q.difficulty.level_name as any} /> : <span className="text-xs text-slate-400">N/A</span>}
                  {/* <AccuracyBar pct={75} /> Accuracy data not in API yet, fallback */}
                  <div className="flex items-center gap-1.5">
                    <Link
                      href={`/admin/questions/${q.id}`}
                      className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-blue-50 flex items-center justify-center text-slate-500 hover:text-primary transition-all"
                    >
                      <Pencil size={13} />
                    </Link>
<<<<<<< HEAD
                    <button
                      onClick={() => handleDeleteOne(q.id)}
                      className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-red-50 flex items-center justify-center text-slate-500 hover:text-red-500 transition-all"
                    >
                      <Trash2 size={13} />
                    </button>
=======
>>>>>>> 04a9d6a28c8245d10f8f16240b058078623a0b96
                  </div>
                </div>
              );
            })
          )}
        </div> </div>  </div>
        

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 flex-wrap gap-3">
          <p className="text-[11px] text-slate-400">
            Showing {(page - 1) * 10 + 1} to {Math.min(page * 10, meta?.total || 0)} of {meta?.total || 0} questions
          </p>
          <div className="flex items-center gap-1.5">
            <Pagination current={page} total={meta?.last_page || 1} onChange={setPage} />
          </div>
        </div>
      </div>

      {/* Page footer */}
      <footer className="flex items-center justify-between pt-2 flex-wrap gap-3 border-t border-slate-100">
        <p className="text-[11px] text-slate-300">© 2024 Nurse Prep Admin Panel. Medical SaaS Question Management System.</p>
        <div className="flex items-center gap-4">
          {["System Logs", "API Documentation", "Help Desk"].map((l) => (
            <a key={l} href="#" className="text-[11px] text-slate-400 hover:text-primary transition-colors">{l}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}