"use client";
import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import {
  Info, Search,
  ChevronRight, Wand2, Clock, CheckSquare,
} from "lucide-react";
import {
  useGetQuestionsQuery,
  useGetCategoriesTopicsQuery,
} from "@/redux/features/api/admin/adminQuestionsApi";
import { 
  useGetExamByIdQuery, 
  useUpdateExamMutation,
  useAddQuestionsToExamMutation,
  useRemoveQuestionsFromExamMutation 
} from "@/redux/features/api/admin/adminExamApi";
import { toast } from "react-hot-toast";
import Input from "@/components/ui/Input";
import Image from "next/image";
import Button from "@/components/ui/Button";

// ─── Difficulty badge ─────────────────────────────────────────────────────────
function DiffBadge({ level }: { level: string }) {
  const map: Record<string, string> = {
    Beginner: "bg-emerald-50 text-emerald-600 border-emerald-100",
    Intermediate: "bg-amber-50 text-amber-600 border-amber-100",
    Advanced: "bg-red-50 text-red-500 border-red-100",
  };
  return (
    <span className={`text-sm font-semibold px-2 py-0.5 rounded-full border ${map[level] || "bg-slate-50 text-slate-500 border-slate-100"}`}>
      {level}
    </span>
  );
}

// ─── Question row (in the right panel) ───────────────────────────────────────
function QuestionRow({
  question,
  selected,
  onToggle,
}: {
  question: any;
  selected: boolean;
  onToggle: () => void;
}) {
  const difficultyLevel = question.difficulty?.level_name ?? "Unknown";

  return (
    <div
      onClick={onToggle}
      className={`border-b border-slate-100 last:border-0 px-4 py-3.5 cursor-pointer transition-colors
        ${selected ? "bg-blue-50/60" : "hover:bg-slate-50/80"}`}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <div className={`mt-0.5 w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 transition-all
          ${selected ? "bg-primary border-blue-600" : "border-slate-300 bg-white"}`}>
          {selected && (
            <svg width="8" height="7" viewBox="0 0 8 7" fill="none">
              <path d="M1 3.5l2.5 2.5 3.5-5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <span className="text-sm font-bold text-primary">ID: {question.question_id}</span>
            <DiffBadge level={difficultyLevel} />
            <span className="flex items-center gap-1 text-sm text-slate-400">
              <Clock size={10} />
              Never Used
            </span>
          </div>
          <p className="text-xs leading-relaxed text-slate-600">
            {question.question_text}
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function EditMockExamPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const { data: examData, isLoading: examLoading } = useGetExamByIdQuery(id);
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [licenseType, setLicenseType] = useState("RN");
  const [totalQuestions, setTotalQuestions] = useState(75);
  const [timeLimit, setTimeLimit] = useState(120);
  const [passingScore, setPassingScore] = useState(70);
  const [shuffleQ, setShuffleQ] = useState(true);
  const [shuffleA, setShuffleA] = useState(true);

  const [qSearch, setQSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [categoryName, setCategoryName] = useState("");
  const [topicId, setTopicId] = useState("");
  const [topicName, setTopicName] = useState("");
  const [difficultyId, setDifficultyId] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // Populate data when fetched
  useEffect(() => {
    if (examData?.data) {
      const e = examData.data;
      setTitle(e.title);
      setDescription(e.description);
      setLicenseType(e.license_type);
      setTotalQuestions(e.total_questions || 0);
      setTimeLimit(e.time_limit || 0);
      setPassingScore(e.passing_score || 0);
      
      if (e.category) {
        setCategoryName(e.category.category_name);
        setCategoryId(e.category.id);
      }
      if (e.topic) {
        setTopicName(e.topic.topic_name);
        setTopicId(e.topic.id);
      } else {
        setTopicName("");
        setTopicId("");
      }
      
      if (e.questions) {
        setSelectedIds(new Set(e.questions.map(q => q.id)));
      }
    }
  }, [examData]);

  // Fetch filter data
  const { data: filterData } = useGetCategoriesTopicsQuery();
  
  // Fetch questions
  const { data: qData, isLoading: qLoading } = useGetQuestionsQuery({
    license: licenseType,
    category: categoryName || undefined,
    topic: topicName || undefined,
    difficulty: difficultyId || undefined,
    limit: 100,
  });

  const [updateExam, { isLoading: isUpdating }] = useUpdateExamMutation();
  const [addQuestions] = useAddQuestionsToExamMutation();
  const [removeQuestions] = useRemoveQuestionsFromExamMutation();

  const questions = qData?.data || [];
  
  const filteredQuestions = useMemo(() => {
    if (!qSearch) return questions;
    return questions.filter(q => 
      q.question_text.toLowerCase().includes(qSearch.toLowerCase()) ||
      q.question_id.toLowerCase().includes(qSearch.toLowerCase())
    );
  }, [questions, qSearch]);

  const toggleQuestion = (qid: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(qid)) next.delete(qid);
      else next.add(qid);
      return next;
    });
  };

  const randomlySelect = () => {
    const ids = questions.slice(0, totalQuestions).map((q) => q.id);
    setSelectedIds(new Set(ids));
  };

  const selectedCount = selectedIds.size;

  const handleUpdateExam = async () => {
    if (!title || selectedCount === 0 || !categoryId) {
      toast.error("Please fill all required fields and select questions.");
      return;
    }

    try {
      // 1. Update basic details
      await updateExam({
        id,
        body: {
          title,
          description,
          licenseType,
          categoryId,
          totalQuestions: Number(totalQuestions),
          time_limit: Number(timeLimit),
          passingScore: Number(passingScore),
          ...(topicId ? { topicId } : {}),
        }
      }).unwrap();

      // 2. Manage questions
      const initialIds = new Set(examData?.data?.questions?.map(q => q.id) || []);
      const currentIds = Array.from(selectedIds);
      
      const toAdd = currentIds.filter(qid => !initialIds.has(qid));
      const toRemove = Array.from(initialIds).filter(qid => !selectedIds.has(qid));
      
      if (toAdd.length > 0) {
        await addQuestions({ examId: id, questionIds: toAdd }).unwrap();
      }
      if (toRemove.length > 0) {
        await removeQuestions({ examId: id, questionIds: toRemove }).unwrap();
      }
      
      toast.success("Exam updated successfully!");
      router.push("/admin/exams");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to update exam");
    }
  };

  if (examLoading) {
    return <div className="p-10 text-center">Loading exam details...</div>;
  }

  return (
    <div className="mx-auto flex flex-col gap-5 pb-8">
      <nav className="flex items-center gap-2 text-xs text-slate-400">
        <Link href="/admin/exams" className="hover:text-primary transition-colors">Mock Exams</Link>
        <ChevronRight size={11} />
        <span className="text-slate-600 font-medium">Edit Exam</span>
      </nav>

      <h1 className="text-2xl font-bold text-slate-800 -mt-1">Edit Mock Test</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        {/* LEFT column */}
        <div className="flex flex-col gap-4">
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-5">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
                <Info size={18} className="text-white" />
              </div>
              <h2 className="text-sm md:text-base font-bold text-slate-800">Basic Information</h2>
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">Exam Title</label>
                <input
                  type="text"
                  placeholder="e.g., Comprehensive NCLEX-RN Mock Exam 1"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm text-slate-700 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/5 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">Description</label>
                <textarea
                  placeholder="Provide instructions for students..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-3.5 py-2.5 text-sm text-slate-700 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/5 transition-all resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">License Type</label>
                <div className="relative">
                  <select
                    value={licenseType}
                    onChange={(e) => setLicenseType(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-700 bg-white border border-slate-200 rounded-xl appearance-none focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/5 transition-all pr-10"
                  >
                    <option value="RN">RN - Registered Nurse</option>
                    <option value="LPN">LPN - Licensed Practical Nurse</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-5">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center">
                <Image src="/icons/dashboard/rule.svg" alt="Rule" width={18} height={18} />
              </div>
              <h2 className="text-sm md:text-base font-bold text-slate-800">Rules Engine</h2>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-5">
              <div>
                <label className="block text-sm font-semibold text-slate-500 mb-1.5">Total Questions</label>
                <Input
                  type="number"
                  value={totalQuestions}
                  onChange={(e) => setTotalQuestions(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-500 mb-1.5">Time Limit (min)</label>
                <Input
                  type="number"
                  value={timeLimit}
                  onChange={(e) => setTimeLimit(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-500 mb-1.5">Passing Score (%)</label>
                <Input
                  type="number"
                  value={passingScore}
                  onChange={(e) => setPassingScore(Number(e.target.value))}
                />
              </div>
            </div>          
          </div>
        </div>

        {/* RIGHT column */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-slate-100">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center">
                <Image src="/icons/home/library_books.svg" alt="Align Left" width={18} height={18} />
              </div>
              <h2 className="text-sm md:text-lg font-bold text-slate-800">Question Selection</h2>
            </div>
            <div className="relative mb-4">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by ID, keyword..."
                value={qSearch}
                onChange={(e) => setQSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-2 text-xs text-slate-700 border border-slate-200 rounded-xl focus:outline-none focus:border-primary/50 transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm md:text-md font-bold text-slate-400 uppercase mb-2">Category</p>
                <select 
                  value={categoryName} 
                  onChange={(e) => {
                    const name = e.target.value;
                    setCategoryName(name);
                    const cat = filterData?.data?.categories.find(c => c.category_name === name);
                    setCategoryId(cat ? cat.id : "");
                  }}
                  className="w-full text-sm border border-slate-200 rounded-lg p-1"
                >
                  <option value="">Select Category</option>
                  {filterData?.data?.categories.map(c => (
                    <option key={c.id} value={c.category_name}>{c.category_name}</option>
                  ))}
                </select>
              </div>
              <div>
                <p className="text-sm md:text-md font-bold text-slate-400 uppercase mb-2">Topic</p>
                <select 
                  value={topicName} 
                  onChange={(e) => {
                    const name = e.target.value;
                    setTopicName(name);
                    const topic = filterData?.data?.topics.find(t => t.topic_name === name);
                    setTopicId(topic ? topic.id : "");
                  }}
                  className="w-full text-xs border border-slate-200 rounded-lg p-1"
                >
                  <option value="">Select Topic</option>
                  {filterData?.data?.topics.map(t => (
                    <option key={t.id} value={t.topic_name}>{t.topic_name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between px-5 py-2.5 bg-slate-50 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <CheckSquare size={14} className="text-primary" />
              <span className="text-xs  font-bold text-slate-700 uppercase">
                Available: {questions.length}
              </span>
              {selectedCount > 0 && (
                <span className="text-sm font-bold text-primary">
                  · Selected: {selectedCount}
                </span>
              )}
            </div>
            <button
              onClick={randomlySelect}
              className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-blue-700"
            >
              <Wand2 size={12} />
              Auto Select
            </button>
          </div>

          <div className="overflow-y-auto" style={{ maxHeight: "420px" }}>
            {qLoading ? (
              <div className="py-12 text-center text-xs text-slate-400">Loading questions...</div>
            ) : filteredQuestions.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-400">No questions found.</div>
            ) : (
              filteredQuestions.map((q) => (
                <QuestionRow
                  key={q.id}
                  question={q}
                  selected={selectedIds.has(q.id)}
                  onToggle={() => toggleQuestion(q.id)}
                />
              ))
            )}
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 bg-white border border-slate-200 rounded-2xl shadow-lg px-5 py-3.5 flex items-center justify-between gap-4 flex-wrap z-10">
        <Link href="/admin/exams" className="text-sm font-semibold text-slate-500">Cancel</Link>
        <div className="flex items-center gap-3">
          <div className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl">
            {selectedCount} Questions Selected
          </div>
          <Button
            onClick={handleUpdateExam}
            disabled={isUpdating || selectedCount === 0 || !title || selectedCount != totalQuestions}
          >
            {isUpdating ? "Updating..." : "Update Exam"}
          </Button>
        </div>
      </div>
    </div>
  );
}
