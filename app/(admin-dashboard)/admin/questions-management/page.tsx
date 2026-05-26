"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Trash2, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

import { useGetCategoriesTopicsQuery } from "@/redux/features/api/admin/adminQuestionsApi";
import {
  useDeleteCategoryMutation,
  useBulkDeleteCategoriesMutation,
  useDeleteTopicMutation,
  useBulkDeleteTopicsMutation,
  useDeleteDifficultyMutation,
  useBulkDeleteDifficultiesMutation,
  useDeleteAllQuestionsMutation,
} from "@/redux/features/api/admin/adminQuestionsDeleteApi";
import { ConfirmationModal } from "@/components/ui/modal/ConfirmationModal";

export default function QuestionsManagementPage() {
  const { data, isLoading, refetch } = useGetCategoriesTopicsQuery();

  const [deleteCategory] = useDeleteCategoryMutation();
  const [bulkDeleteCategories] = useBulkDeleteCategoriesMutation();
  const [deleteTopic] = useDeleteTopicMutation();
  const [bulkDeleteTopics] = useBulkDeleteTopicsMutation();
  const [deleteDifficulty] = useDeleteDifficultyMutation();
  const [bulkDeleteDifficulties] = useBulkDeleteDifficultiesMutation();
  const [deleteAllQuestions, { isLoading: isDeletingAll }] = useDeleteAllQuestionsMutation();

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>([]);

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

  // Category handlers
  const handleSelectCategory = (id: string) => {
    setSelectedCategories(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };
  const handleDeleteCategory = (id: string) => {
    setModalConfig({
      isOpen: true,
      title: "Delete Category",
      message: "Are you sure you want to delete this category? This action cannot be undone.",
      onConfirm: async () => {
        try {
          await deleteCategory(id).unwrap();
          toast.success("Category deleted");
          setSelectedCategories(prev => prev.filter(i => i !== id));
          refetch();
        } catch (e: any) {
          toast.error(e?.data?.message || "Failed to delete");
        } finally {
          closeModal();
        }
      }
    });
  };
  const handleBulkDeleteCategories = () => {
    setModalConfig({
      isOpen: true,
      title: "Delete Categories",
      message: `Delete ${selectedCategories.length} categories?`,
      onConfirm: async () => {
        try {
          await bulkDeleteCategories({ ids: selectedCategories }).unwrap();
          toast.success("Categories deleted");
          setSelectedCategories([]);
          refetch();
        } catch (e: any) {
          toast.error(e?.data?.message || "Failed to delete");
        } finally {
          closeModal();
        }
      }
    });
  };

  // Topic handlers
  const handleSelectTopic = (id: string) => {
    setSelectedTopics(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };
  const handleDeleteTopic = (id: string) => {
    setModalConfig({
      isOpen: true,
      title: "Delete Topic",
      message: "Are you sure you want to delete this topic?",
      onConfirm: async () => {
        try {
          await deleteTopic(id).unwrap();
          toast.success("Topic deleted");
          setSelectedTopics(prev => prev.filter(i => i !== id));
          refetch();
        } catch (e: any) {
          toast.error(e?.data?.message || "Failed to delete");
        } finally {
          closeModal();
        }
      }
    });
  };
  const handleBulkDeleteTopics = () => {
    setModalConfig({
      isOpen: true,
      title: "Delete Topics",
      message: `Delete ${selectedTopics.length} topics?`,
      onConfirm: async () => {
        try {
          await bulkDeleteTopics({ ids: selectedTopics }).unwrap();
          toast.success("Topics deleted");
          setSelectedTopics([]);
          refetch();
        } catch (e: any) {
          toast.error(e?.data?.message || "Failed to delete");
        } finally {
          closeModal();
        }
      }
    });
  };

  // Difficulty handlers
  const handleSelectDifficulty = (id: string) => {
    setSelectedDifficulties(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };
  const handleDeleteDifficulty = (id: string) => {
    setModalConfig({
      isOpen: true,
      title: "Delete Difficulty",
      message: "Are you sure you want to delete this difficulty?",
      onConfirm: async () => {
        try {
          await deleteDifficulty(id).unwrap();
          toast.success("Difficulty deleted");
          setSelectedDifficulties(prev => prev.filter(i => i !== id));
          refetch();
        } catch (e: any) {
          toast.error(e?.data?.message || "Failed to delete");
        } finally {
          closeModal();
        }
      }
    });
  };
  const handleBulkDeleteDifficulties = () => {
    setModalConfig({
      isOpen: true,
      title: "Delete Difficulties",
      message: `Delete ${selectedDifficulties.length} difficulties?`,
      onConfirm: async () => {
        try {
          await bulkDeleteDifficulties({ ids: selectedDifficulties }).unwrap();
          toast.success("Difficulties deleted");
          setSelectedDifficulties([]);
          refetch();
        } catch (e: any) {
          toast.error(e?.data?.message || "Failed to delete");
        } finally {
          closeModal();
        }
      }
    });
  };

  const handleDeleteAllQuestions = () => {
    setModalConfig({
      isOpen: true,
      title: "Delete All Questions",
      message: "Are you sure you want to delete ALL questions? This action is irreversible.",
      onConfirm: async () => {
        try {
          await deleteAllQuestions().unwrap();
          toast.success("All questions have been deleted.");
        } catch (error: any) {
          toast.error(error?.data?.message || "Failed to delete all questions.");
        } finally {
          closeModal();
        }
      },
    });
  };

  return (
    <div className="mx-auto flex flex-col gap-5 pb-6">
      <ConfirmationModal
        isOpen={modalConfig.isOpen}
        title={modalConfig.title}
        message={modalConfig.message}
        onConfirm={modalConfig.onConfirm}
        onCancel={closeModal}
      />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            href="/admin/questions"
            className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-primary hover:border-blue-300 transition-all shadow-sm"
          >
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Questions Management</h1>
            <p className="text-sm text-slate-400 mt-0.5">Manage Categories, Topics, and Difficulties.</p>
          </div>
        </div>
        <button
          onClick={handleDeleteAllQuestions}
          disabled={isDeletingAll}
          className="flex items-center gap-2 text-sm font-semibold text-white bg-red-500 hover:bg-red-600 px-4 py-2.5 rounded-xl transition-all shadow-sm disabled:opacity-50"
        >
          {isDeletingAll ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
          Delete All Questions
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-blue-500" />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ManagementCard
            title="Categories"
            items={data?.data?.categories || []}
            selectedIds={selectedCategories}
            onSelect={handleSelectCategory}
            onSelectAll={(checked) => setSelectedCategories(checked ? (data?.data?.categories.map(c => c.id) || []) : [])}
            onDeleteOne={handleDeleteCategory}
            onBulkDelete={handleBulkDeleteCategories}
            nameKey="category_name"
          />
          <ManagementCard
            title="Topics"
            items={data?.data?.topics || []}
            selectedIds={selectedTopics}
            onSelect={handleSelectTopic}
            onSelectAll={(checked) => setSelectedTopics(checked ? (data?.data?.topics.map(t => t.id) || []) : [])}
            onDeleteOne={handleDeleteTopic}
            onBulkDelete={handleBulkDeleteTopics}
            nameKey="topic_name"
          />
          <ManagementCard
            title="Difficulties"
            items={data?.data?.difficulties || []}
            selectedIds={selectedDifficulties}
            onSelect={handleSelectDifficulty}
            onSelectAll={(checked) => setSelectedDifficulties(checked ? (data?.data?.difficulties.map(d => d.id) || []) : [])}
            onDeleteOne={handleDeleteDifficulty}
            onBulkDelete={handleBulkDeleteDifficulties}
            nameKey="level_name"
          />
        </div>
      )}
    </div>
  );
}

interface ManagementCardProps {
  title: string;
  items: any[];
  selectedIds: string[];
  onSelect: (id: string) => void;
  onSelectAll: (checked: boolean) => void;
  onDeleteOne: (id: string) => void;
  onBulkDelete: () => void;
  nameKey: string;
}

function ManagementCard({ title, items, selectedIds, onSelect, onSelectAll, onDeleteOne, onBulkDelete, nameKey }: ManagementCardProps) {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl shadow-sm flex flex-col h-[600px]">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
        <h2 className="font-bold text-slate-800">{title} ({items.length})</h2>
        {selectedIds.length > 0 && (
          <button
            onClick={onBulkDelete}
            className="flex items-center gap-1.5 text-xs font-semibold text-red-600 bg-red-50 border border-red-200 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-all"
          >
            <Trash2 size={12} />
            Delete ({selectedIds.length})
          </button>
        )}
      </div>
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
        {items.length === 0 && <p className="text-sm text-slate-400 text-center py-10">No {title.toLowerCase()} found.</p>}
        {items.length > 0 && (
          <div className="flex items-center gap-3 px-3 py-2 bg-slate-50 rounded-lg mb-2">
            <input
              type="checkbox"
              checked={selectedIds.length === items.length}
              onChange={(e) => onSelectAll(e.target.checked)}
              className="rounded border-slate-300 w-3.5 h-3.5"
            />
            <span className="text-xs font-bold text-slate-500 uppercase">Select All</span>
          </div>
        )}
        {items.map((item: any) => (
          <div key={item.id} className="flex items-center justify-between group px-3 py-2 hover:bg-slate-50 rounded-xl transition-colors border border-transparent hover:border-slate-100">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={selectedIds.includes(item.id)}
                onChange={() => onSelect(item.id)}
                className="rounded border-slate-300 w-3.5 h-3.5"
              />
              <span className="text-sm text-slate-700 font-medium">{item[nameKey]}</span>
            </div>
            <button
              onClick={() => onDeleteOne(item.id)}
              className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-red-50 flex items-center justify-center text-slate-500 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100"
            >
              <Trash2 size={13} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
