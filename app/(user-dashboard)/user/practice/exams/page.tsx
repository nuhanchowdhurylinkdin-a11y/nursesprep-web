'use client';

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useGetExamsQuery } from "@/redux/features/api/admin/adminExamApi";

export default function PracticeExamListPage() {
  const searchParams = useSearchParams();

  const licenseType = searchParams.get("licenseType") || "RN";
  const category = searchParams.get("category") || "";
  const topic = searchParams.get("topic") || "";

  const shouldFetch = Boolean(licenseType && category && topic);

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

  return (
    <div className="min-h-screen bg-slate-50 px-2 py-5">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/user/practice"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <ChevronLeft className="h-4 w-4" />
              Back
            </Link>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Available Exams</h1>
              <p className="mt-0.5 text-sm text-slate-500">Showing exams for your selected category & topic.</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 md:p-6">
          {!shouldFetch ? (
            <p className="text-sm text-slate-600">Missing required filters. Please go back and select category and topic.</p>
          ) : isLoading ? (
            <p className="text-sm font-semibold text-slate-500">Loading exams…</p>
          ) : isError ? (
            <p className="text-sm font-semibold text-red-600">Failed to load exams.</p>
          ) : exams.length === 0 ? (
            <p className="text-sm text-slate-600">No exams found for these filters.</p>
          ) : (
            <div className="space-y-3">
              {exams.map((exam) => (
                <div
                  key={exam.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <p className="truncate text-base font-bold text-slate-900">{exam.title}</p>
                      <p className="mt-1 text-sm text-slate-600">{exam.description}</p>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-2 text-xs font-semibold">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">{exam.total_questions} Questions</span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">{exam.time_limit} min</span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">Pass {exam.passing_score}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
