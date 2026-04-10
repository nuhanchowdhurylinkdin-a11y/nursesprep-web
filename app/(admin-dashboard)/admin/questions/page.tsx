"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { Plus, Search, Pencil, FileUp, Loader2 } from "lucide-react";
import { Dropdown } from "@/components/ui/Dropdown";
import { LicenseBadge } from "@/components/ui/badge/LicenseBadge";
import { Pagination } from "@/components/ui/Pagination";

import { DiffBadge } from "@/components/ui/badge/DiffBadge";
import { 
  useGetQuestionsQuery, 
  useGetCategoriesTopicsQuery, 
  useUploadQuestionsMutation 
} from "@/redux/features/api/admin/adminQuestionsApi";
import toast from "react-hot-toast";
import { getSocket } from "@/utils/socket";
import { UploadProgressModal } from "@/components/ui/modal/UploadProgressModal";

export default function QuestionLibraryPage() {
  const [search, setSearch] = useState("");
  const [licenseFilter, setLicenseFilter] = useState("All Licenses");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [diffFilter, setDiffFilter] = useState("All Difficulties");
  const [page, setPage] = useState(1);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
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

  const questions = qData?.data || [];
  const meta = qData?.meta;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "text/csv" && !file.name.endsWith(".csv")) {
      toast.error("Please upload only CSV files.");
      return;
    }
     

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await uploadQuestions(formData).unwrap();
      const userId = res?.data?.userId;
      toast.success("Upload started. Processing...");

      setUploadState({
      isOpen: true,
      progress: 0,
      status: "uploading",
      fileName: file.name,
      }); 

      setUploadState(prev => ({ ...prev, status: "processing", progress: 10 }));

      const socket = getSocket();
      const eventName = `upload_progress_${userId}`;
      
      const onProgress = (progressData: any) => {
        console.log("Progress:", progressData);
        
        setUploadState(prev => ({
          ...prev,
          progress: progressData.progress,
          status: progressData.progress === 100 ? "completed" : "processing"
        }));

        if (progressData.progress === 100) {
          socket.off(eventName, onProgress);
        }
      };

      socket.on(eventName, onProgress);

      if (fileInputRef.current) fileInputRef.current.value = "";
      refetch();
    } catch (err: any) {
      setUploadState(prev => ({ ...prev, status: "error" }));
      toast.error(err?.data?.message || "Failed to upload questions.");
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
        <div className="grid grid-cols-[1fr_0.7fr_1.8fr_1.2fr_1.2fr_auto] gap-3 px-5 py-3 border-b border-slate-100">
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
                  className={`grid grid-cols-[1fr_0.7fr_1.8fr_1.2fr_1.2fr_auto] gap-3 items-center px-5 py-3.5 hover:bg-slate-50/60 transition-colors ${!q.status ? "opacity-50" : ""}`}
                >
                  <span className="text-xs font-bold text-slate-800">{q.question_id}</span>
                  <LicenseBadge type={q.license.license_name} />
                  <span className="text-xs text-slate-600 truncate ">{q.category.category_name}</span>
                  <span className="text-xs text-slate-600">{q.topic.topic_name}</span>
                  <DiffBadge level={q.difficulty.level_name as any} />
                  {/* <AccuracyBar pct={75} /> Accuracy data not in API yet, fallback */}
                  <Link
                    href={`/admin/questions/${q.id}`}
                    className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-blue-50 flex items-center justify-center text-slate-500 hover:text-primary transition-all"
                  >
                    <Pencil size={13} />
                  </Link>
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

      {/* ── Bottom stats ── */}
      {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Global Accuracy", value: "68.4%", sub: "+1.2%", subColor: "text-emerald-500" },
          { label: "Active Database", value: meta?.total.toLocaleString() || "0", sub: "Questions", subColor: "text-slate-400" },
          { label: "RN Coverage", value: "842", sub: null, subColor: "" },
          { label: "LPN Coverage", value: "406", sub: null, subColor: "" },
        ].map(({ label, value, sub, subColor }) => (
          <div key={label} className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-slate-800">{value}</span>
              {sub && <span className={`text-xs font-semibold ${subColor}`}>{sub}</span>}
            </div>
          </div>
        ))}
      </div> */}

      {/* Page footer */}
      <footer className="flex items-center justify-between pt-2 flex-wrap gap-3 border-t border-slate-100">
        <p className="text-[11px] text-slate-300">© 2024 NursePrep Pro Admin Panel. Medical SaaS Question Management System.</p>
        <div className="flex items-center gap-4">
          {["System Logs", "API Documentation", "Help Desk"].map((l) => (
            <a key={l} href="#" className="text-[11px] text-slate-400 hover:text-primary transition-colors">{l}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}