"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ChevronRight, AlignLeft, FileText, Save, Monitor,
  Loader2,
  Trash2,
} from "lucide-react";
import { SelectField } from "@/components/ui/SelectField";
import Image from "next/image";
import { 
  useGetQuestionByIdQuery, 
  useGetCategoriesTopicsQuery, 
  useUpdateQuestionMutation 
} from "@/redux/features/api/admin/adminQuestionsApi";
import toast from "react-hot-toast";
import { useParams } from "next/navigation";

// ─── Answer option row ────────────────────────────────────────────────────────
function AnswerOption({
  letter, text, isCorrect, onMarkCorrect, onChange,
}: {
  letter: string; text: string; isCorrect: boolean;
  onMarkCorrect: () => void; onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-3">
      {/* Letter */}
      <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 border
        ${isCorrect ? "bg-primary text-white border-blue-600" : "bg-slate-100 text-slate-600 border-slate-200"}`}>
        {letter}
      </div>
      {/* Input */}
      <input
        type="text"
        value={text}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 text-sm text-slate-700 bg-white border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"
      />
      {/* Correct radio */}
      <button
        onClick={onMarkCorrect}
        className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 hover:text-primary transition-colors shrink-0"
      >
        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0
          ${isCorrect ? "border-blue-600 bg-primary" : "border-slate-300"}`}>
          {isCorrect && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
        </div>
        Correct
      </button>
    </div>
  );
}

// ─── Student Preview ──────────────────────────────────────────────────────────
function StudentPreview({
  text, options, correctIndex,
}: {
  text: string; options: string[]; correctIndex: number;
}) {
  const [selected, setSelected] = useState<number | null>(correctIndex);
  const letters = ["A", "B", "C", "D"];

  useEffect(() => {
    setSelected(correctIndex);
  }, [correctIndex]);

  return (
    <div className="bg-blue-50 border border-blue-100 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-blue-100">
        <div className="flex items-center gap-2">
          <Monitor size={13} className="text-primary" />
          <span className="text-[11px] font-bold text-primary uppercase tracking-widest">Student Preview</span>
        </div>
        <span className="text-[10px] font-bold text-white bg-emerald-500 px-2 py-0.5 rounded-full">Live</span>
      </div>

      <div className="px-4 py-4">
        <p className="text-xs text-slate-700 leading-relaxed mb-4">{text || "Your question text will appear here..."}</p>
        <div className="flex flex-col gap-2">
          {options.map((opt, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className={`flex items-center gap-2.5 text-left w-full px-3.5 py-2.5 rounded-xl border text-xs transition-all
                ${selected === i
                  ? "bg-white border-blue-400 text-blue-700 font-medium shadow-sm"
                  : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"}`}
            >
              <span className="font-semibold shrink-0">{letters[i]}.</span>
              {opt || `Option ${letters[i]}`}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function EditQuestionPage() {
  const params = useParams();
  const id = params.id as string;

  const { data: qResult, isLoading: isQLoading } = useGetQuestionByIdQuery(id);
  const { data: filterResult } = useGetCategoriesTopicsQuery();
  const [updateQuestion, { isLoading: isUpdating }] = useUpdateQuestionMutation();

  const [mounted, setMounted] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [licenseId, setLicenseId] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [topicId, setTopicId] = useState("");
  const [difficultyId, setDifficultyId] = useState("");
  const [scenario, setScenario] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctIdx, setCorrectIdx] = useState(0);
  const [explanation, setExplanation] = useState("");
  const [rationaleA, setRationaleA] = useState("");
  const [rationaleB, setRationaleB] = useState("");
  const [rationaleC, setRationaleC] = useState("");
  const [rationaleD, setRationaleD] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (qResult?.data) {
      const q = qResult.data;
      setIsActive(q.status);
      setLicenseId(q.license?.id || "");
      setCategoryId(q.category?.id || "");
      setTopicId(q.topic?.id || "");
      setDifficultyId(q.difficulty?.id || "");
      setScenario(q.question_text);
      setOptions([q.option_a, q.option_b, q.option_c, q.option_d]);
      setCorrectIdx(["A", "B", "C", "D"].indexOf(q.correct_answers[0]));
      setExplanation(q.explanation_main);
      setRationaleA(q.rationale_a);
      setRationaleB(q.rationale_b);
      setRationaleC(q.rationale_c);
      setRationaleD(q.rationale_d);
    }
  }, [qResult]);

  if (!mounted || isQLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-primary" size={40} />
      </div>
    );
  }

  const qData = qResult?.data;
  const categories = filterResult?.data?.categories || [];
  const topics = filterResult?.data?.topics || [];
  const difficulties = filterResult?.data?.difficulties || [];
  const licenses = filterResult?.data?.licenses || [];

  function updateOption(i: number, val: string) {
    const next = [...options];
    next[i] = val;
    setOptions(next);
  }

  async function handleSave() {
    try {
      await updateQuestion({
        id: id,
        body: {
          licenseId,
          categoryId,
          topicId,
          difficultyId,
          question_text: scenario,
          option_a: options[0],
          option_b: options[1],
          option_c: options[2],
          option_d: options[3],
          correct_answers: [["A", "B", "C", "D"][correctIdx]],
          status: isActive,
        }
      }).unwrap();
      
      setSaved(true);
      toast.success("Question updated successfully!");
      setTimeout(() => setSaved(false), 2500);
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to update question.");
    }
  }

  return (
    <div className="mx-auto flex flex-col gap-5 pb-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-400">
        <Link href="/admin/questions" className="hover:text-primary transition-colors">Questions</Link>
        <ChevronRight size={11} />
        <span className="text-slate-600 font-medium">Question #{qData?.question_id}</span>
      </nav>

      {/* Title + status toggles */}
      <div className="flex items-center justify-between gap-4 flex-wrap -mt-1">
        <h1 className="text-2xl font-bold text-slate-800">Edit Question #{qData?.question_id}</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsActive(true)}
            className={`flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-xl border transition-all
              ${isActive ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-white text-slate-400 border-slate-200 hover:border-emerald-200"}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-emerald-500" : "bg-slate-300"}`} />
            ACTIVE
          </button>
          <button
            onClick={() => setIsActive(false)}
            className={`text-xs font-semibold px-3.5 py-1.5 rounded-xl border transition-all
              ${!isActive ? "bg-slate-100 text-slate-700 border-slate-300" : "bg-white text-slate-400 border-slate-200 hover:border-slate-300"}`}
          >
            DISABLED
          </button>
        </div>
      </div>

      {/* ── Two-column layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        {/* ── LEFT: Metadata + Question Content ── */}
        <div className="flex flex-col gap-5">
          {/* Metadata & Attributes */}
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-5">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center">
                <AlignLeft size={15} className="text-primary" />
              </div>
              <h2 className="text-sm  md:text-lg font-bold text-slate-800">Metadata &amp; Attributes</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <SelectField 
                label="License Type" 
                value={licenseId} 
                options={licenses.map(l => ({ label: l.license_name, value: l.id }))} 
                onChange={setLicenseId} 
              />
              <SelectField 
                label="Category" 
                value={categoryId} 
                options={categories.map(c => ({ label: c.category_name, value: c.id }))} 
                onChange={setCategoryId}  
              />
              <SelectField 
                label="Topic" 
                value={topicId} 
                options={topics.map(t => ({ label: t.topic_name, value: t.id }))} 
                onChange={setTopicId} 
              />
              <SelectField 
                label="Difficulty Level" 
                value={difficultyId} 
                options={difficulties.map(d => ({ label: d.level_name, value: d.id }))} 
                onChange={setDifficultyId}  
              />
            </div>
          </div>

          {/* Question Content */}
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-5">
            <div className="flex items-center gap-2 mb-5">
               <Image src="/icons/dashboard/practice.svg" alt="Align Left" className="text-primary!" width={20} height={20} />
              <h2 className="text-sm md:text-lg font-bold text-slate-800">Question Content</h2>
            </div>
            {/* Scenario */}
            <div className="mb-5">
              <label className="block text-xs md:text-sm font-semibold text-[#4C669A] mb-1.5">Scenario / Prompt</label>
              <div className="border border-slate-200 rounded-xl overflow-hidden focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-50 transition-all">
                <textarea
                  value={scenario}
                  onChange={(e) => setScenario(e.target.value)}
                  rows={5}
                  className="w-full px-3.5 py-3 text-sm text-slate-700 resize-none focus:outline-none"
                />
              </div>
            </div>

            {/* Answer choices */}
            <div>
              <label className="block text-xs md:text-sm font-semibold text-[#4C669A] mb-3">Answer Choices</label>
              <div className="flex flex-col gap-2.5">
                {["A", "B", "C", "D"].map((letter, i) => (
                  <AnswerOption
                    key={letter}
                    letter={letter}
                    text={options[i]}
                    isCorrect={correctIdx === i}
                    onMarkCorrect={() => setCorrectIdx(i)}
                    onChange={(v) => updateOption(i, v)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT: Rationale + Strategy + Preview ── */}
        <div className="flex flex-col gap-5">

          {/* Correct Rationale */}
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-xl bg-blue-50 flex items-center justify-center">
                  <FileText size={20} className="text-primary" />
                </div>
                <h2 className="text-sm md:text-lg font-bold text-slate-800">Explanation</h2>
              </div>
            </div>
            <textarea
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              rows={5}
              className="w-full px-5 py-4 text-sm text-slate-600 leading-relaxed resize-none focus:outline-none"
            />
          </div>

          {/* Option Rationales (Individual) - Can be added here if needed, but for now focusing on main rationale */}
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4 flex flex-col gap-4">
             <h2 className="text-sm font-bold text-slate-800">Option Rationales</h2>
             {["A", "B", "C", "D"].map((letter, i) => (
               <div key={letter}>
                 <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Rationale {letter}</label>
                 <textarea 
                   className="w-full border border-slate-100 rounded-lg p-2 text-xs focus:outline-none focus:border-blue-300" 
                   value={[rationaleA, rationaleB, rationaleC, rationaleD][i]}
                   onChange={(e) => {
                     const val = e.target.value;
                     if(i===0) setRationaleA(val);
                     if(i===1) setRationaleB(val);
                     if(i===2) setRationaleC(val);
                     if(i===3) setRationaleD(val);
                   }}
                   rows={2}
                 />
               </div>
             ))}
          </div>

          {/* Live Student Preview */}
          <StudentPreview
            text={scenario}
            options={options}
            correctIndex={correctIdx}
          />
        </div>
      </div>

      {/* ── Bottom action bar ── */}
      <div className="sticky bottom-0 bg-white border border-slate-200 rounded-2xl shadow-lg px-5 py-3.5 flex items-center justify-between gap-4 flex-wrap">
        <button className="flex items-center gap-1.5 text-xs font-semibold text-red-500 hover:text-red-600 transition-colors">
          <Trash2 size={14} />
          Delete Question
        </button>
        <div className="flex items-center gap-3">
          <button className="text-sm font-semibold text-slate-500 hover:text-slate-700 transition-colors">
            Discard Changes
          </button>
          <button
            onClick={handleSave}
            disabled={isUpdating}
            className={`flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-xl transition-all shadow-sm
              ${saved ? "bg-emerald-600 text-white" : "bg-primary hover:bg-blue-700 text-white"}`}
          >
            {isUpdating ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            {saved ? "Saved!" : (isUpdating ? "Updating..." : "Save & Update")}
          </button>
        </div>
      </div>
    </div>
  );
}