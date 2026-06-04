"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import toast from "react-hot-toast";
import {
  useDeleteExamMutation,
  useGetExamsQuery,
} from "@/redux/features/api/admin/adminExamApi";
import { Dropdown } from "@/components/ui/Dropdown";
import { Pagination } from "@/components/ui/Pagination";
import { type ExamStatus } from "@/lib/mockExamData";
import archiveImage from "@/public/icons/dashboard/exams/archive.svg";
import editImage from "@/public/icons/dashboard/exams/edit.svg";
import deleteImage from "@/public/icons/dashboard/exams/delete.svg";
import Image from "next/image";
import { LicenseBadge } from "@/components/ui/badge/LicenseBadge";
import { ConfirmationModal } from "@/components/ui/modal/ConfirmationModal";

type MutationError = {
  data?: {
    message?: string;
  };
};

// ─── Action buttons ───────────────────────────────────────────────────────────
function ActionButtons({
  status,
  id,
  onDelete,
  isDeleting,
}: {
  status: ExamStatus;
  id: string;
  onDelete: () => void;
  isDeleting: boolean;
}) {
  if (status === "Archived") {
    return (
      <div className="flex items-center gap-5">
        <button className="w-6 h-6 rounded-lg cursor-pointer flex items-center justify-center text-primary fill-primary hover:text-primary transition-all" title="Restore">
          <Image src={archiveImage} alt="Archive" width={20} height={20} />
        </button>
        <button
          type="button"
          onClick={onDelete}
          disabled={isDeleting}
          className="w-6 h-6 rounded-lg cursor-pointer hover:bg-red-50 flex items-center justify-center text-primary fill-primary hover:text-red-500 transition-all disabled:cursor-not-allowed disabled:opacity-50"
          title="Delete"
        >
          <Image src={deleteImage} alt="Delete" width={20} height={20} />
        </button>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-5">
      <Link
        href={`/admin/exams/edit/${id}`}
        className="w-6 h-6 rounded-lg cursor-pointer flex items-center justify-center text-primary fill-primary hover:text-primary transition-all"
        title="Edit"
      >
        <Image src={editImage} alt="Edit" width={20} height={20} />
      </Link>
      <button
        type="button"
        onClick={onDelete}
        disabled={isDeleting}
        className="w-6 h-6 rounded-lg cursor-pointer hover:bg-red-50 flex items-center justify-center text-primary fill-primary hover:text-red-500 transition-all disabled:cursor-not-allowed disabled:opacity-50"
        title="Delete"
      >
        <Image src={deleteImage} alt="Delete" width={20} height={20} />
      </button>
      {/* <button className="w-6 h-6 rounded-lg cursor-pointer flex items-center justify-center text-primary fill-primary hover:text-red-500 transition-all" title="Archive">
        <Image src={unarchiveImage} alt="Archive" width={20} height={20} />
      </button> */}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function MockExamsPage() {
  const [licenseFilter, setLicenseFilter] = useState("All Types");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [examToDelete, setExamToDelete] = useState<{ id: string; title: string } | null>(null);

  const { data, isLoading, isError, refetch } = useGetExamsQuery({
    page,
    limit: 10,
    licenseType: licenseFilter !== "All Types" ? licenseFilter : undefined,
  });
  const [deleteExam, { isLoading: isDeletingExam }] = useDeleteExamMutation();

  const exams = data?.data || [];
  const meta = data?.meta;

  const filtered = exams.filter((e) => {
    return e.title.toLowerCase().includes(search.toLowerCase());
  });

  const formatDate = (dateStr: string) =>
    new Intl.DateTimeFormat("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    }).format(new Date(dateStr));

  const handleConfirmDelete = async () => {
    if (!examToDelete) {
      return;
    }

    try {
      await deleteExam(examToDelete.id).unwrap();
      toast.success("Exam deleted successfully.");
      setExamToDelete(null);
      await refetch();
    } catch (error) {
      const message =
        (error as MutationError)?.data?.message || "Failed to delete exam.";
      toast.error(message);
    }
  };

  return (
    <div className="mx-auto flex flex-col gap-5 pb-6">
      <ConfirmationModal
        isOpen={Boolean(examToDelete)}
        title="Delete Exam"
        message={
          examToDelete
            ? `Are you sure you want to delete "${examToDelete.title}"? This action cannot be undone.`
            : ""
        }
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          if (!isDeletingExam) {
            setExamToDelete(null);
          }
        }}
        isLoading={isDeletingExam}
        confirmText="Delete Exam"
      />

      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Mock Exams</h1>
          <p className="text-sm text-slate-400 mt-0.5">Manage and track performance of all historical mock tests.</p>
        </div>
        <Link
          href="/admin/exams/create"
          className="flex items-center gap-2 bg-primary hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-sm shrink-0"
        >
          <Plus size={15} />
          Create New Mock Exam
        </Link>
      </div>

      {/* Filters + Search */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-4 flex items-center justify-between gap-4 flex-wrap">
       <div className="flex items-center gap-4">
         <Dropdown
          label="License"
          value={licenseFilter}
          options={["All Types", "RN", "LPN"]}
          onChange={setLicenseFilter}
        />
       
       </div>
        <div className=" min-w-[200px]">
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Filter exams by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400 focus:bg-white transition-all"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[950px]">
            {/* Header row */}
            <div className="grid grid-cols-[2.5fr_1fr_1.2fr_1fr_1fr_auto] gap-3 px-5 py-3 border-b border-slate-100">
              {["Exam Title", "License Type", "Questions", "Time Limit", "Created Date",  "Actions"].map((h) => (
                <p key={h} className="text-xs md:text-sm font-bold text-[#4C669A] tracking-wider">{h}</p>
              ))}
            </div>

            {/* Data rows */}
            <div className="divide-y divide-slate-50">
              {isLoading ? (
                <div className="px-5 py-10 text-center text-sm text-slate-400">Loading exams...</div>
              ) : isError ? (
                <div className="px-5 py-10 text-center text-sm text-red-400">Failed to load exams.</div>
              ) : filtered.length === 0 ? (
                <div className="px-5 py-10 text-center text-sm text-slate-400">No exams match your filters.</div>
              ) : (
                filtered.map((exam) => (
                  <div
                    key={exam.id}
                    className="grid grid-cols-[2.5fr_1fr_1.2fr_1fr_1fr_auto] gap-3 items-center px-5 py-4 hover:bg-slate-50/60 transition-colors"
                  >
                    {/* Title */}
                    <div className="min-w-0">
                      <p className="text-sm md:text-md lg:text-lg font-bold text-slate-800 truncate">{exam.title}</p>
                      <p className="text-sm md:text-md text-slate-400">ID: {exam.id.slice(-6).toUpperCase()}</p>
                    </div>

                    {/* License */}
                    <LicenseBadge type={exam.license_type} />

                    {/* Questions */}
                    <span className="text-xs text-slate-600 ">{exam.total_questions}</span>

                    {/* Time limit */}
                    <span className="text-xs text-slate-600 ">{exam.time_limit}m</span>

                    {/* Date */}
                    <span className="text-xs text-blue-500 font-medium ">
                      {formatDate(exam.created_at)}
                    </span>                 

                    {/* Actions */}
                    <ActionButtons
                      id={exam.id}
                      status="Published"
                      isDeleting={isDeletingExam && examToDelete?.id === exam.id}
                      onDelete={() => setExamToDelete({ id: exam.id, title: exam.title })}
                    />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        {meta && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 flex-wrap gap-3">
            <p className="text-[11px] text-slate-400">
              Showing {(page - 1) * 10 + 1} to {Math.min(page * 10, meta.total)} of {meta.total} exams
            </p>
            <Pagination current={page} total={meta.last_page} onChange={setPage} />
          </div>
        )}
      </div>

      {/* Page footer */}
      <footer className="flex items-center justify-between pt-2 flex-wrap gap-3 border-t border-slate-100">
        <p className="text-[11px] text-slate-300">© 2024 Nurse Prep Admin Console. All rights reserved.</p>
        <div className="flex items-center gap-4">
          {["System Health", "Support Documentation", "Security Audit"].map((l) => (
            <a key={l} href="#" className="text-[11px] text-slate-400 hover:text-primary transition-colors">{l}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}
