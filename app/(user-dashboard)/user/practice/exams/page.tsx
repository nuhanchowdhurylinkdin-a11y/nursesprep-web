'use client';

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Beaker, ChevronLeft, Heart, Pill, ShieldPlus, Stethoscope } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import { useGetExamsQuery } from "@/redux/features/api/admin/adminExamApi";
import { useCreatePracticeSessionMutation } from "@/redux/features/api/user/practiceSessionApi";

const examIcons = [Heart, Beaker, Pill, ShieldPlus, Stethoscope];

const PENDING_SESSION_STORAGE_KEY = "hyzee.pendingPracticeSession";

export default function PracticeExamListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [startingExamId, setStartingExamId] = useState<string | null>(null);

  const licenseType = searchParams.get("licenseType") || "RN";
  const category = searchParams.get("category") || "";
  const topic = searchParams.get("topic") || "";

  const shouldFetch = Boolean(licenseType && category && topic);

  const [createPracticeSession] = useCreatePracticeSessionMutation();

  const {
    data: examsResponse,
    isLoading,
    isError,
  } = useGetExamsQuery(
    {
      licenseType,
      category,
      topic,
    },
    {
      skip: !shouldFetch,
    }
  );

  const exams = useMemo(() => examsResponse?.data ?? [], [examsResponse?.data]);

  const handleStartExam = async (examId: string) => {
    if (!shouldFetch) {
      toast.error("Missing required filters. Please go back and select category and topic.");
      return;
    }

    if (!examId) {
      toast.error("Missing exam id.");
      return;
    }

    try {
      setStartingExamId(examId);
      const response = await createPracticeSession({
        mode: "exam",
        category_id: category,
        topic_id: topic,
        exam_id: examId,
        license_type: licenseType,
      }).unwrap();

      if (!response?.data?.questions || response.data.questions.length === 0) {
        toast.error("No questions found for this exam.");
        return;
      }

      sessionStorage.setItem(PENDING_SESSION_STORAGE_KEY, JSON.stringify(response.data));
      router.push("/user/practice");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to start exam session.");
    } finally {
      setStartingExamId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-2 py-5">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/user/practice"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ChevronLeft className="h-4 w-4" />
              Back
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Available Exams</h1>
              <p className="mt-1 text-sm text-slate-500">Choose an exam to start your quiz.</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-4 md:p-6">
          {!shouldFetch ? (
            <p className="text-sm text-slate-600">Missing required filters. Please go back and select category and topic.</p>
          ) : isLoading ? (
            <p className="text-sm font-semibold text-slate-500">Loading exams…</p>
          ) : isError ? (
            <p className="text-sm font-semibold text-red-600">Failed to load exams.</p>
          ) : exams.length === 0 ? (
            <p className="text-sm text-slate-600">No exams found for these filters.</p>
          ) : (
            <div className="space-y-4">
              {exams.map((exam, index) => {
                const Icon = examIcons[index % examIcons.length];
                const isHighYield =
                  (exam.title || "").toLowerCase().includes("high yield") ||
                  (exam.description || "").toLowerCase().includes("high yield");

                return (
                  <div
                    key={exam.id}
                    className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-blue-700">
                        <Icon className="h-6 w-6" />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="truncate text-base font-bold text-slate-900 sm:text-lg">{exam.title}</p>
                          {isHighYield ? (
                            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
                              High Yield
                            </span>
                          ) : null}
                        </div>

                        <p className="mt-1 text-sm font-semibold text-slate-500">
                          {exam.total_questions} Questions • {exam.time_limit} min
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:justify-end">
                      <button
                        type="button"
                        onClick={() => handleStartExam(exam.id)}
                        disabled={startingExamId === exam.id}
                        className="inline-flex h-11 items-center justify-center rounded-2xl bg-blue-600 px-6 text-sm font-semibold text-white hover:bg-blue-700"
                      >
                        {startingExamId === exam.id ? "Starting…" : "Start Exam"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
