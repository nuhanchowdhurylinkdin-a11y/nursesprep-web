'use client';

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  Beaker,
  ChevronRight,
  Filter,
  Heart,
  Pill,
  ShieldPlus,
  Stethoscope,
} from "lucide-react";
import toast from "react-hot-toast";
import { useGetProfileQuery } from "@/redux/features/api/auth/authApi";
import { useGetCategoriesTopicsQuery } from "@/redux/features/api/admin/adminQuestionsApi";
import { useCreatePracticeSessionMutation, useLazyGetPracticeSessionQuery, useSubmitAnswerMutation, useSubmitSessionMutation } from "@/redux/features/api/user/practiceSessionApi";
import { PracticeSessionResponseData, SubmitSessionResponse } from "@/types/practiceSession";
import { getCookie } from "@/utils/cookie";

const categoryIcons = [Pill, Stethoscope, Heart, ShieldPlus];
const topicIcons = [Heart, Beaker, Pill, ShieldPlus];

const PENDING_SESSION_STORAGE_KEY = "hyzee.pendingPracticeSession";
const RESUME_SESSION_STORAGE_KEY = "hyzee.resumePracticeSession";

export default function UserPracticePage() {
  const router = useRouter();
  const token = getCookie("accessToken");
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [selectedTopicId, setSelectedTopicId] = useState("");
  const [isRandomized, setIsRandomized] = useState(true);
  const [selectedDifficultyId, setSelectedDifficultyId] = useState("");
  const [selectedQuestionCount, setSelectedQuestionCount] = useState("10");
  const [customQuestionCount, setCustomQuestionCount] = useState("");
  const [selectedMode, setSelectedMode] = useState("tutor");
  const [practiceSession, setPracticeSession] = useState<PracticeSessionResponseData | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string[]>>({});
  const [submittedQuestions, setSubmittedQuestions] = useState<Set<string>>(new Set());
  const [createPracticeSession, { isLoading: isCreatingSession }] = useCreatePracticeSessionMutation();
  const [fetchPracticeSession] = useLazyGetPracticeSessionQuery();
  const [submitAnswer, { isLoading: isSubmittingAnswer }] = useSubmitAnswerMutation();
  const [submitSession, { isLoading: isSubmittingSession }] = useSubmitSessionMutation();
  const [sessionResults, setSessionResults] = useState<SubmitSessionResponse | null>(null);
  const [visibleReviewCount, setVisibleReviewCount] = useState(2);
  const [examAnalysisFilter, setExamAnalysisFilter] = useState<"all" | "incorrect" | "correct">("all");
  const [expandedAnalysisQuestionId, setExpandedAnalysisQuestionId] = useState<string | null>(null);

  const { data: profileResponse } = useGetProfileQuery(undefined, {
    skip: !token,
  });
  const { data: categoriesTopicsData } = useGetCategoriesTopicsQuery();
  const licenseType = profileResponse?.data?.license_type?.license_name?.trim() || "";

  const categories = useMemo(() => categoriesTopicsData?.data.categories ?? [], [categoriesTopicsData?.data.categories]);
  const topics = useMemo(() => categoriesTopicsData?.data.topics ?? [], [categoriesTopicsData?.data.topics]);
  const difficulties = useMemo(() => categoriesTopicsData?.data.difficulties ?? [], [categoriesTopicsData?.data.difficulties]);

  const activeCategoryId = selectedCategoryId || categories[0]?.id || "";
  const activeTopicId = selectedTopicId || topics[0]?.id || "";
  const activeDifficultyId = selectedDifficultyId || difficulties[0]?.id || "";

  const resolvedQuestionCount = selectedQuestionCount === "custom"
    ? customQuestionCount.trim()
    : selectedQuestionCount;
  const questionCountNumber = Number.parseInt(resolvedQuestionCount || "0", 10) || 0;
  const estimatedMinutes = Math.max(1, Math.round(questionCountNumber * 1.2));

  const currentQuestion = practiceSession?.questions[currentQuestionIndex];
  const isLastQuestion = practiceSession
    ? currentQuestionIndex >= practiceSession.questions.length - 1
    : false;
  const progressPercentage = practiceSession && practiceSession.total_questions > 0
    ? ((currentQuestionIndex + 1) / practiceSession.total_questions) * 100
    : 0;
  const selectedAnswerKeys = currentQuestion
    ? selectedAnswers[currentQuestion.session_question_id] || []
    : [];
  const isCurrentQuestionSubmitted = currentQuestion
    ? submittedQuestions.has(currentQuestion.session_question_id)
    : false;
  const shouldShowRationale = currentQuestion && (
    practiceSession?.mode === "practice" ||
    isCurrentQuestionSubmitted
  );

  const selectedRationale = useMemo(() => {
    if (!currentQuestion || selectedAnswerKeys.length === 0) {
      return "";
    }

    const rationaleSource = currentQuestion.rationales;
    if (!rationaleSource) {
      return "";
    }

    const rationaleParts: string[] = [];
    selectedAnswerKeys.forEach((key) => {
      const rationalesByKey: Record<string, string> = {
        A: rationaleSource.option_a,
        B: rationaleSource.option_b,
        C: rationaleSource.option_c,
        D: rationaleSource.option_d,
      };
      const rationale = rationalesByKey[key.toUpperCase()];
      if (rationale) {
        rationaleParts.push(rationale);
      }
    });

    return rationaleParts.join("\n\n");
  }, [currentQuestion, selectedAnswerKeys]);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(PENDING_SESSION_STORAGE_KEY);
      if (!raw) {
        return;
      }

      sessionStorage.removeItem(PENDING_SESSION_STORAGE_KEY);
      const parsed = JSON.parse(raw) as PracticeSessionResponseData;

      if (!parsed?.id || !Array.isArray(parsed?.questions) || parsed.questions.length === 0) {
        toast.error("Invalid session data. Please start again.");
        return;
      }

      setSessionResults(null);
      setPracticeSession(parsed);
      setCurrentQuestionIndex(0);
      setSelectedAnswers({});
      setSubmittedQuestions(new Set());
      setVisibleReviewCount(2);
      toast.success("Exam session started successfully.");
    } catch {
      toast.error("Failed to load session. Please start again.");
    }
  }, []);

  useEffect(() => {
    // If we already loaded a pending session (from exam list), don't overwrite it.
    if (practiceSession) {
      return;
    }

    const run = async () => {
      try {
        const raw = sessionStorage.getItem(RESUME_SESSION_STORAGE_KEY);
        if (!raw) return;

        sessionStorage.removeItem(RESUME_SESSION_STORAGE_KEY);
        const parsed = JSON.parse(raw) as { sessionId?: string };
        const sessionId = parsed?.sessionId;
        if (!sessionId) return;

        const response = await fetchPracticeSession(sessionId).unwrap();
        const resumed = response.data;

        if (!resumed?.id || !Array.isArray(resumed?.questions) || resumed.questions.length === 0) {
          toast.error("Unable to resume session. Please start again.");
          return;
        }

        setSessionResults(null);
        setPracticeSession(resumed);

        // Restore answered selections + submitted markers
        const restoredAnswers: Record<string, string[]> = {};
        const restoredSubmitted = new Set<string>();
        resumed.questions.forEach((q) => {
          if (Array.isArray(q.selected_answers) && q.selected_answers.length > 0) {
            restoredAnswers[q.session_question_id] = q.selected_answers;
            restoredSubmitted.add(q.session_question_id);
          }
        });
        setSelectedAnswers(restoredAnswers);
        setSubmittedQuestions(restoredSubmitted);

        // Jump to the next unanswered question (first where no selected answers)
        const nextIndex = resumed.questions.findIndex(
          (q) => !Array.isArray(q.selected_answers) || q.selected_answers.length === 0
        );
        setCurrentQuestionIndex(nextIndex >= 0 ? nextIndex : 0);

        setVisibleReviewCount(2);
        toast.success("Resumed session successfully.");
      } catch (error: any) {
        toast.error(error?.data?.message || "Failed to resume session.");
      }
    };

    run();
  }, [fetchPracticeSession, practiceSession]);

  const handleStartPractice = async () => {
    if (!activeCategoryId || !activeTopicId) {
      toast.error("Please select category and topic.");
      return;
    }

    if (!licenseType) {
      toast.error("Please update your license type first.");
      return;
    }

    if (selectedMode === "exam") {
      const params = new URLSearchParams({
        licenseType,
        category: activeCategoryId,
        topic: activeTopicId,
      });
      router.push(`/user/practice/exams?${params.toString()}`);
      return;
    }

    if (!activeDifficultyId) {
      toast.error("Please select difficulty.");
      return;
    }

    if (!resolvedQuestionCount || Number.parseInt(resolvedQuestionCount, 10) <= 0) {
      toast.error("Please choose a valid number of questions.");
      return;
    }

    try {
      const response = await createPracticeSession({
        mode: selectedMode === "tutor" ? "practice" : "exam",
        difficulty_id: activeDifficultyId,
        category_id: activeCategoryId,
        topic_id: activeTopicId,
        license_type: licenseType,
        question_count: resolvedQuestionCount,
        randomize: isRandomized,
      }).unwrap();

      if (!response.data.questions || response.data.questions.length === 0) {
        toast.error("No questions found for the selected filters. Please try different options.");
        return;
      }

      setPracticeSession(response.data);
      setCurrentQuestionIndex(0);
      setSelectedAnswers({});
      setSubmittedQuestions(new Set());
      toast.success("Session started successfully.");
    } catch (error: any) {
      const errorMessage = error?.data?.message || "Failed to start session.";
      toast.error(errorMessage);
    }
  };

  const handleSelectAnswer = (optionKey: string) => {
    if (!currentQuestion || isCurrentQuestionSubmitted) {
      return;
    }

    setSelectedAnswers((prev) => {
      const currentAnswers = prev[currentQuestion.session_question_id] || [];
      const isSelected = currentAnswers.includes(optionKey);

      return {
        ...prev,
        [currentQuestion.session_question_id]: isSelected
          ? currentAnswers.filter((key) => key !== optionKey)
          : [...currentAnswers, optionKey],
      };
    });
  };

  const handleSubmitAnswer = async () => {
    if (!currentQuestion || !practiceSession || selectedAnswerKeys.length === 0) {
      return false;
    }

    try {
      await submitAnswer({
        sessionId: practiceSession.id,
        questionId: currentQuestion.session_question_id,
        payload: { selected_answers: selectedAnswerKeys },
      }).unwrap();

      setSubmittedQuestions((prev) => new Set([...prev, currentQuestion.session_question_id]));
      return true;
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to submit answer.");
      return false;
    }
  };

  const handleSubmitSession = async () => {
    if (!practiceSession || !currentQuestion) {
      return;
    }

    // First, check if the last question's answer needs to be submitted
    if (!isCurrentQuestionSubmitted) {
      // Check if an answer is selected
      if (selectedAnswerKeys.length === 0) {
        toast.error("Please select at least one answer for the last question.");
        return;
      }

      // Submit the answer for the last question first
      const submitted = await handleSubmitAnswer();
      if (!submitted) {
        return;
      }
    }

    try {
      const response = await submitSession({
        sessionId: practiceSession.id,
      }).unwrap();

      setSessionResults(response.data);
      setVisibleReviewCount(2);
      setExamAnalysisFilter("all");
      setExpandedAnalysisQuestionId(null);
      setPracticeSession(null);
      toast.success("Session submitted successfully!");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to submit session.");
    }
  };

  const handleNextQuestion = async () => {
    if (!practiceSession || !currentQuestion) {
      return;
    }

    // Check if answer is selected
    if (selectedAnswerKeys.length === 0) {
      toast.error("Please select at least one answer.");
      return;
    }

    // Submit answer if not yet submitted
    if (!isCurrentQuestionSubmitted) {
      const submitted = await handleSubmitAnswer();
      if (!submitted) {
        return;
      }
    }

    // Move to next question
    if (isLastQuestion) {
      return;
    }

    setCurrentQuestionIndex((prev) => prev + 1);
  };

  if (practiceSession && currentQuestion) {
    return (
      <div className="min-h-screen bg-slate-50 px-2 py-5">
        <div className="mx-auto w-full max-w-5xl rounded-3xl border border-slate-200 bg-white p-4 md:p-6">
          <div className="mb-5">
            <div className="mb-2 flex items-center gap-3 text-xs font-semibold">
              <p className="text-slate-700">Question {currentQuestionIndex + 1} of {practiceSession.total_questions}</p>
              <p className="text-blue-600">{practiceSession.mode === "practice" ? "Practice Progress" : "Exam Progress"}</p>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100">
              <div
                className="h-2 rounded-full bg-blue-600 transition-all"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 p-4 md:p-6">
            <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              {currentQuestion.category.name}
            </span>
            <h2 className="mt-4 text-xl font-bold leading-relaxed text-slate-900">
              {currentQuestion.question_prompt}
            </h2>

            <div className="mt-6 space-y-3">
              {currentQuestion.options.map((option) => {
                const isSelected = selectedAnswerKeys.includes(option.key);

                return (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => handleSelectAnswer(option.key)}
                    disabled={isCurrentQuestionSubmitted}
                    className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                      isSelected
                        ? "border-blue-600 bg-blue-50"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    } ${isCurrentQuestionSubmitted ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
                  >
                    <span
                      className={`inline-flex h-5 w-5 items-center justify-center rounded-full border-2 text-[11px] font-bold ${
                        isSelected
                          ? "border-blue-600 text-blue-600"
                          : "border-slate-300 text-slate-400"
                      }`}
                    >
                      {option.key}
                    </span>
                    <span className={`text-sm ${isSelected ? "font-semibold text-slate-800" : "text-slate-600"}`}>
                      {option.text}
                    </span>
                  </button>
                );
              })}
            </div>

            {shouldShowRationale && selectedAnswerKeys.length > 0 && (
              <div className="mt-6 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
                <p className="text-sm font-bold text-emerald-700">Correct Rationale</p>
                {currentQuestion.explanation_main ? (
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{currentQuestion.explanation_main}</p>
                ) : null}
                {selectedRationale ? (
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 whitespace-pre-wrap">{selectedRationale}</p>
                ) : null}
              </div>
            )}

            <div className="mt-6 flex gap-3 justify-end">
              {isLastQuestion ? (
                <button
                  type="button"
                  onClick={handleSubmitSession}
                  disabled={isSubmittingSession}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmittingSession ? (
                    <>
                      <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Session
                      <ChevronRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  disabled={isSubmittingAnswer}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmittingAnswer ? (
                    <>
                      <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                      Submitting...
                    </>
                  ) : (
                    <>
                      Next Question
                      <ChevronRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (sessionResults) {
    const formatDuration = (totalSeconds: number) => {
      const safeSeconds = Number.isFinite(totalSeconds) ? Math.max(0, Math.floor(totalSeconds)) : 0;
      const minutes = Math.floor(safeSeconds / 60);
      const seconds = safeSeconds % 60;
      return `${minutes}m ${String(seconds).padStart(2, "0")}s`;
    };

    const derivedTimeTakenSeconds = (() => {
      if (typeof sessionResults.time_taken_seconds === "number") {
        return sessionResults.time_taken_seconds;
      }
      if (sessionResults.submitted_at) {
        const started = new Date(sessionResults.started_at).getTime();
        const submitted = new Date(sessionResults.submitted_at).getTime();
        if (Number.isFinite(started) && Number.isFinite(submitted) && submitted >= started) {
          return Math.floor((submitted - started) / 1000);
        }
      }
      return null;
    })();

    if (sessionResults.mode === "exam") {
      const passed = sessionResults.passed ?? null;
      const accuracy = Math.round(sessionResults.score_percentage);
      const passLabel = passed === null
        ? "Exam Completed"
        : passed
          ? "PASS - NCLEX STANDARDS"
          : "DID NOT PASS - NCLEX STANDARDS";

      const passDescription = passed === null
        ? "Your exam has been submitted. Review your performance below."
        : passed
          ? "Your performance meets the current proficiency benchmark for the licensure examination."
          : "Your performance is below the current proficiency benchmark. Review incorrect questions and retry.";

      const focusCategoryName = sessionResults.filters?.category?.name || "-";
      const timeSpentLabel = derivedTimeTakenSeconds === null ? "-" : formatDuration(derivedTimeTakenSeconds);
      const totalQuestionsLabel = String(sessionResults.total_questions ?? sessionResults.questions?.length ?? 0);

      const allQuestions = sessionResults.questions ?? [];
      const analysisQuestions = allQuestions.filter((q) => {
        if (examAnalysisFilter === "all") return true;
        if (examAnalysisFilter === "correct") return q.is_correct === true;
        if (examAnalysisFilter === "incorrect") return q.is_correct === false;
        return true;
      });

      const handleReviewIncorrect = () => {
        setExamAnalysisFilter("incorrect");
        setExpandedAnalysisQuestionId(null);
        const el = document.getElementById("exam-detailed-analysis");
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      };

      return (
        <div className="min-h-screen bg-slate-50 px-2 py-5">
          <div className="mx-auto w-full max-w-5xl">
            <div className="rounded-3xl border border-slate-200 bg-white p-4 md:p-6">
              <div className="flex flex-col items-center text-center">
                <div className="relative h-28 w-28">
                  <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="54" fill="none" stroke="#e2e8f0" strokeWidth="10" />
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="10"
                      strokeDasharray={`${(accuracy / 100) * 2 * Math.PI * 54} ${2 * Math.PI * 54}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-3xl font-bold text-slate-900">{accuracy}%</p>
                    <p className="text-xs font-semibold text-slate-500">Accuracy</p>
                  </div>
                </div>

                <p className="mt-4 text-xs font-semibold text-slate-500">Final Performance Score</p>
              </div>

              <div
                className={`mt-6 flex items-start gap-3 rounded-2xl border p-4 ${
                  passed === false
                    ? "border-red-200 bg-red-50"
                    : "border-emerald-200 bg-emerald-50"
                }`}
              >
                <div
                  className={`mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-full border ${
                    passed === false
                      ? "border-red-200 bg-white text-red-600"
                      : "border-emerald-200 bg-white text-emerald-600"
                  }`}
                >
                  {passed === false ? "✕" : "✓"}
                </div>
                <div className="min-w-0">
                  <p
                    className={`text-sm font-bold ${
                      passed === false ? "text-red-700" : "text-emerald-700"
                    }`}
                  >
                    {passLabel}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {passDescription}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-semibold text-slate-500">Time Spent</p>
                    <p className="mt-2 text-xl font-bold text-slate-900">{timeSpentLabel}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-4">
                    <p className="text-xs font-semibold text-slate-500">Questions</p>
                    <p className="mt-2 text-xl font-bold text-slate-900">{totalQuestionsLabel}</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="text-xs font-semibold text-slate-500">Focus Category</p>
                  <p className="mt-2 text-sm font-bold text-slate-900">{focusCategoryName}</p>
                </div>
              </div>

              <div id="exam-detailed-analysis" className="mt-8">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Detailed Analysis</p>

                <div className="mt-3 grid grid-cols-3 rounded-2xl bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => setExamAnalysisFilter("all")}
                    className={`h-10 rounded-xl text-xs font-semibold transition-colors ${
                      examAnalysisFilter === "all" ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    All ({sessionResults.total_questions})
                  </button>
                  <button
                    type="button"
                    onClick={() => setExamAnalysisFilter("incorrect")}
                    className={`h-10 rounded-xl text-xs font-semibold transition-colors ${
                      examAnalysisFilter === "incorrect" ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    Incorrect ({sessionResults.incorrect_count})
                  </button>
                  <button
                    type="button"
                    onClick={() => setExamAnalysisFilter("correct")}
                    className={`h-10 rounded-xl text-xs font-semibold transition-colors ${
                      examAnalysisFilter === "correct" ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    Correct ({sessionResults.correct_count})
                  </button>
                </div>

                <div className="mt-4 space-y-4">
                  {analysisQuestions.map((q) => {
                    const isCorrect = q.is_correct === true;
                    const isIncorrect = q.is_correct === false;
                    const badgeText = q.category?.name || "";
                    const isExpanded = expandedAnalysisQuestionId === q.session_question_id;
                    const correctAnswerKeys = q.correct_answers ?? [];

                    return (
                      <div key={q.session_question_id} className="rounded-2xl border border-slate-200 bg-white">
                        <div className="flex items-start gap-3 p-4">
                          <div
                            className={`inline-flex h-8 w-8 items-center justify-center rounded-xl text-xs font-bold ${
                              isIncorrect
                                ? "bg-red-50 text-red-600"
                                : isCorrect
                                  ? "bg-emerald-50 text-emerald-600"
                                  : "bg-slate-100 text-slate-600"
                            }`}
                            aria-label={isIncorrect ? "Incorrect" : isCorrect ? "Correct" : "Unanswered"}
                          >
                            {q.question_number}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-3">
                              <p className="text-sm font-semibold leading-relaxed text-slate-900">
                                {q.question_prompt}
                              </p>
                              {badgeText ? (
                                <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                                  {badgeText}
                                </span>
                              ) : null}
                            </div>

                            <button
                              type="button"
                              onClick={() => setExpandedAnalysisQuestionId(isExpanded ? null : q.session_question_id)}
                              className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-blue-600 hover:text-blue-700"
                            >
                              VIEW RATIONALE →
                            </button>
                          </div>
                        </div>

                        {isExpanded ? (
                          <div className="border-t border-slate-200 p-4">
                            <div className="grid gap-3 md:grid-cols-2">
                              {q.options.map((option) => {
                                const isUserSelected = q.selected_answers?.includes(option.key) ?? false;
                                const isCorrectAnswer = correctAnswerKeys.includes(option.key);

                                let optionClassName = "border-slate-200 bg-slate-50 text-slate-700";
                                let indicator: ReactNode = null;

                                if (isCorrectAnswer) {
                                  optionClassName = "border-emerald-200 bg-emerald-50 text-slate-700";
                                  indicator = <span className="text-emerald-500">✓</span>;
                                }

                                if (isUserSelected && !isCorrectAnswer) {
                                  optionClassName = "border-red-200 bg-red-50 text-slate-700";
                                  indicator = <span className="text-red-500">✕</span>;
                                }

                                return (
                                  <div
                                    key={option.key}
                                    className={`flex min-h-[48px] items-center justify-between rounded-lg border px-3 py-2.5 text-sm transition-colors ${optionClassName}`}
                                  >
                                    <span className="pr-3 leading-snug">{option.text}</span>
                                    {indicator ? (
                                      <span className="flex h-5 w-5 items-center justify-center text-sm font-bold">
                                        {indicator}
                                      </span>
                                    ) : null}
                                  </div>
                                );
                              })}
                            </div>

                            {q.explanation_main ? (
                              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                                <p className="text-xs font-bold text-slate-700">Rationale</p>
                                <p className="mt-2 text-sm leading-relaxed text-slate-700">{q.explanation_main}</p>
                              </div>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      setSessionResults(null);
                      setPracticeSession(null);
                      setCurrentQuestionIndex(0);
                      setSelectedAnswers({});
                      setSubmittedQuestions(new Set());
                      setVisibleReviewCount(2);
                      setExamAnalysisFilter("all");
                      setExpandedAnalysisQuestionId(null);
                    }}
                    className="inline-flex h-11 items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Retake Exam
                  </button>
                  <button
                    type="button"
                    onClick={handleReviewIncorrect}
                    className="inline-flex h-11 items-center justify-center rounded-2xl bg-blue-600 px-6 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    Review Incorrect
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    const passPercentage = 75; // Assuming 75% is pass threshold
    const isPassed = sessionResults.score_percentage >= passPercentage;

    return (
      <div className="min-h-screen bg-slate-50 px-2 py-5">
        <div className="mx-auto w-full max-w-5xl">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Practice Session Report</h1>
              <p className="mt-1 text-sm text-slate-500">
                Session completed on {new Date(sessionResults.started_at).toLocaleDateString()} • {sessionResults.filters.category.name}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setSessionResults(null);
                  setPracticeSession(null);
                  setCurrentQuestionIndex(0);
                  setSelectedAnswers({});
                  setSubmittedQuestions(new Set());
                  setVisibleReviewCount(2);
                }}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Retake Session
              </button>
              <button
                type="button"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Review Incorrect
              </button>
            </div>
          </div>

          {/* Score Card */}
          <div className="grid gap-4 md:grid-cols-4 mb-6">
            {/* Score */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-center">
                <div className="relative h-32 w-32">
                  <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="54" fill="none" stroke="#e2e8f0" strokeWidth="8" />
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      fill="none"
                      stroke={isPassed ? "#3b82f6" : "#f87171"}
                      strokeWidth="8"
                      strokeDasharray={`${(sessionResults.score_percentage / 100) * 2 * Math.PI * 54} ${2 * Math.PI * 54}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-3xl font-bold text-slate-900">{Math.round(sessionResults.score_percentage)}%</p>
                    <p className="text-xs text-slate-500">Score</p>
                  </div>
                </div>
              </div>
              <p className={`mt-4 text-center text-sm font-semibold ${isPassed ? "text-blue-700" : "text-red-700"}`}>
                {isPassed ? "Great performance!" : "Keep practicing!"}
              </p>
              <p className={`text-center text-xs ${isPassed ? "text-blue-600" : "text-red-600"}`}>
                {isPassed ? `You are ${sessionResults.score_percentage - passPercentage}% above the benchmark!` : `You need ${passPercentage - sessionResults.score_percentage}% more to pass!`}
              </p>
            </div>

            {/* Correct Answers */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
                  <svg className="h-8 w-8 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <p className="mt-4 text-center text-3xl font-bold text-slate-900">{String(sessionResults.correct_count).padStart(2, "0")}</p>
              <p className="text-center text-sm font-semibold text-slate-600">Correct Answers</p>
            </div>

            {/* Incorrect Answers */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
                  <svg className="h-8 w-8 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <p className="mt-4 text-center text-3xl font-bold text-slate-900">{String(sessionResults.incorrect_count).padStart(2, "0")}</p>
              <p className="text-center text-sm font-semibold text-slate-600">Incorrect Answers</p>
            </div>

            {/* Total Questions */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
                  <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
              <p className="mt-4 text-center text-3xl font-bold text-slate-900">{sessionResults.total_questions}</p>
              <p className="text-center text-sm font-semibold text-slate-600">Total Questions</p>
            </div>
          </div>

          {/* Detailed Question Review */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-lg font-bold text-slate-900">Detailed Question Review</h2>
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  type="button"
                  className="rounded-full px-3 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-100"
                >
                  All ({sessionResults.total_questions})
                </button>
                <button
                  type="button"
                  className="rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-500"
                >
                  Incorrect ({sessionResults.incorrect_count})
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {sessionResults.questions.slice(0, visibleReviewCount).map((question) => {
                const correctAnswerKeys = question.correct_answers ?? [];

                return (
                  <div
                    key={question.session_question_id}
                    className={`rounded-xl border border-slate-200 bg-white p-4 shadow-sm ${question.is_correct ? "border-l-4 border-l-emerald-500" : "border-l-4 border-l-red-500"}`}
                  >
                    <div className="mb-3 flex items-start justify-between gap-4">
                      <div>
                        <p className={`text-xs font-bold uppercase tracking-[0.12em] ${question.is_correct ? "text-emerald-500" : "text-red-500"}`}>
                          Question {question.question_number} • {question.is_correct ? "Correct" : "Incorrect"}
                        </p>
                        <p className="mt-3 text-base font-semibold leading-relaxed text-slate-900 md:text-[15px]">
                          {question.question_prompt}
                        </p>
                      </div>

                      
                    </div>

                    <div className="grid gap-3 md:grid-cols-2">
                      {question.options.map((option) => {
                        const isUserSelected = question.selected_answers.includes(option.key);
                        const isCorrectAnswer = correctAnswerKeys.includes(option.key);

                        let optionClassName = "border-slate-200 bg-slate-50 text-slate-700";
                        let indicator: ReactNode = null;

                        if (isCorrectAnswer) {
                          optionClassName = "border-emerald-200 bg-emerald-50 text-slate-700";
                          indicator = <span className="text-emerald-500">✓</span>;
                        }

                        if (isUserSelected && !isCorrectAnswer) {
                          optionClassName = "border-red-200 bg-red-50 text-slate-700";
                          indicator = <span className="text-red-500">✕</span>;
                        }

                        return (
                          <div
                            key={option.key}
                            className={`flex min-h-[48px] items-center justify-between rounded-lg border px-3 py-2.5 text-sm transition-colors ${optionClassName}`}
                          >
                            <span className="pr-3 leading-snug">{option.text}</span>
                            {indicator ? (
                              <span className="flex h-5 w-5 items-center justify-center text-sm font-bold">{indicator}</span>
                            ) : null}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {visibleReviewCount < sessionResults.questions.length ? (
              <button
                type="button"
                onClick={() => setVisibleReviewCount((prev) => prev + 2)}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-blue-600 hover:bg-blue-50"
              >
                Load More Questions
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-2 py-5">
      <div className="mb-4 rounded-2xl border border-slate-200 bg-white p-3">
        <input
          type="search"
          placeholder="Search topics, symptoms, or medications..."
          className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
      </div>

      {/* <div className="mb-4 rounded-2xl border border-slate-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-blue-700">Choose Category & Topic</h2>
            <p className="mt-1 text-xs text-slate-500">Select a category and a topic independently.</p>
          </div>
          {isFiltersLoading && <span className="text-xs font-semibold text-slate-400">Loading...</span>}
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <label className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-500">Category</span>
            <select
              value={activeCategoryId}
              onChange={(event) => setSelectedCategoryId(event.target.value)}
              className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.category_name}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-500">Topic</span>
            <select
              value={activeTopicId}
              onChange={(event) => setSelectedTopicId(event.target.value)}
              className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none"
            >
              {topics.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  {topic.topic_name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
            Category: {selectedCategory?.category_name || "None"}
          </span>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">
            Topic: {selectedTopic?.topic_name || "None"}
          </span>
        </div>
      </div> */}

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <section className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-blue-700">Quick Start</h2>
              <button
                type="button"
                onClick={() => setIsRandomized((current) => !current)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500"
                aria-pressed={isRandomized}
              >
                Randomize
                <span
                  className={`relative h-5 w-10 rounded-full transition-colors ${
                    isRandomized ? "bg-blue-600" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
                      isRandomized ? "right-0.5" : "left-0.5"
                    }`}
                  />
                </span>
              </button>
            </div>

            <div className="grid gap-3 md:grid-cols-[1.2fr_1fr]">
              <article className="rounded-2xl border border-slate-200 p-4">
                <p className="text-xs font-semibold text-slate-500">Difficulty Level</p>
                <div className="mt-3 grid grid-cols-3 gap-2 text-xs font-semibold">
                  {difficulties.map((difficulty) => {
                    const isSelected = activeDifficultyId === difficulty.id;

                    return (
                      <button
                        key={difficulty.id}
                        type="button"
                        onClick={() => setSelectedDifficultyId(difficulty.id)}
                        aria-pressed={isSelected}
                        className={`rounded-lg px-3 py-2 transition-colors ${
                          isSelected
                            ? "bg-blue-100 text-blue-700"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {difficulty.level_name}
                      </button>
                    );
                  })}
                </div>
              </article>

              <article className="rounded-2xl border border-slate-200 p-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold text-slate-500">Question Count</p>
                    <p className="mt-1 text-3xl font-bold text-slate-900">{questionCountNumber || 0} Qs</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500">Estimated Time</p>
                    <p className="mt-1 text-3xl font-bold text-slate-900">{estimatedMinutes} min</p>
                  </div>
                </div>
              </article>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-0">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-blue-700">Explore Categories</h2>
              <span className="text-xs font-semibold text-slate-400">{categories.length} items</span>
            </div>

            <div className="space-y-1.5 px-4 py-3">
              {categories.length === 0 ? (
                <p className="py-4 text-sm text-slate-500">No categories available.</p>
              ) : (
                categories.map((category, index) => {
                  const Icon = categoryIcons[index % categoryIcons.length];
                  const isSelected = category.id === activeCategoryId;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setSelectedCategoryId(category.id)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3 py-3 text-left transition-colors ${
                        isSelected
                          ? "border-blue-200 bg-blue-50"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${isSelected ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-500"}`}>
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-800">{category.category_name}</p>
                          <p className="text-xs text-slate-500">Tap to focus this category</p>
                        </div>
                      </div>
                      <ChevronRight className={`h-4 w-4 ${isSelected ? "text-blue-600" : "text-slate-400"}`} />
                    </button>
                  );
                })
              )}
            </div>

            <div className="border-t border-slate-200 px-4 py-3">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Topics</p>
                <button type="button" className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                  <Filter className="h-3 w-3" />
                  Filter
                </button>
              </div>

              <div className="space-y-3">
                {topics.length === 0 ? (
                  <p className="py-2 text-sm text-slate-500">No topics available.</p>
                ) : (
                  topics.map((topic, index) => {
                    const Icon = topicIcons[index % topicIcons.length];
                    const isSelected = topic.id === activeTopicId;

                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setSelectedTopicId(topic.id)}
                        className={`flex w-full items-center justify-between rounded-xl border px-3 py-3 text-left transition-colors ${
                          isSelected
                            ? "border-blue-200 bg-blue-50"
                            : "border-slate-200 bg-white hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${isSelected ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-500"}`}>
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-slate-800">{topic.topic_name}</p>
                            <p className="text-xs text-slate-500">Available for practice</p>
                          </div>
                        </div>
                        <ChevronRight className={`h-4 w-4 ${isSelected ? "text-blue-600" : "text-slate-400"}`} />
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </section>

        <aside className="rounded-2xl border border-slate-200 bg-white p-4">
          <h2 className="text-base font-bold text-slate-800">Quiz Settings</h2>

          <div className="mt-5">
            <p className="text-sm font-semibold text-slate-700">Number of Questions</p>
            <div className="mt-3 grid grid-cols-4 gap-2 text-xs font-semibold">
              {(["10", "25", "50", "custom"] as const).map((option) => {
                const isSelected = selectedQuestionCount === option;
                const label = option === "custom" ? "Custom" : option;

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setSelectedQuestionCount(option);
                      if (option !== "custom") {
                        setCustomQuestionCount("");
                      }
                    }}
                    aria-pressed={isSelected}
                    className={`rounded-lg py-2 transition-colors ${
                      isSelected
                        ? "bg-blue-600 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
            {selectedQuestionCount === "custom" && (
              <>
                <p className="mt-2 text-xs text-slate-400">Custom Amount</p>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={customQuestionCount}
                  onChange={(event) => setCustomQuestionCount(event.target.value)}
                  placeholder="Enter number (max 100)"
                  className="mt-1 h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none"
                />
              </>
            )}
          </div>

          <div className="mt-5">
            <p className="text-sm font-semibold text-slate-700">Select Mode</p>

            <button
              type="button"
              onClick={() => setSelectedMode("tutor")}
              aria-pressed={selectedMode === "tutor"}
              className={`mt-3 w-full rounded-xl border-2 px-3 py-3 text-left transition-colors ${
                selectedMode === "tutor"
                  ? "border-blue-600 bg-blue-50"
                  : "border-slate-200 bg-white hover:bg-slate-50"
              }`}
            >
              <div className="flex items-start gap-2">
                <span
                  className={`mt-0.5 inline-flex h-4 w-4 rounded-full border-2 ${
                    selectedMode === "tutor" ? "border-blue-600" : "border-slate-300"
                  }`}
                >
                  {selectedMode === "tutor" && <span className="m-auto h-2 w-2 rounded-full bg-blue-600" />}
                </span>
                <div>
                  <p className={`text-sm font-semibold ${selectedMode === "tutor" ? "text-blue-700" : "text-slate-700"}`}>
                    Practice Mode
                  </p>
                  <p className={`text-xs ${selectedMode === "tutor" ? "text-blue-600" : "text-slate-500"}`}>
                    See rationales immediately after each answer.
                  </p>
                  <p className={`text-xs ${selectedMode === "tutor" ? "text-blue-600" : "text-slate-500"}`}>
                    Best for learning.
                  </p>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSelectedMode("exam")}
              aria-pressed={selectedMode === "exam"}
              className={`mt-3 w-full rounded-xl border px-3 py-3 text-left transition-colors ${
                selectedMode === "exam"
                  ? "border-blue-600 bg-blue-50"
                  : "border-slate-200 bg-white hover:bg-slate-50"
              }`}
            >
              <div className="flex items-start gap-2">
                <span
                  className={`mt-0.5 inline-flex h-4 w-4 rounded-full border-2 ${
                    selectedMode === "exam" ? "border-blue-600" : "border-slate-300"
                  }`}
                >
                  {selectedMode === "exam" && <span className="m-auto h-2 w-2 rounded-full bg-blue-600" />}
                </span>
                <div>
                  <p className={`text-sm font-semibold ${selectedMode === "exam" ? "text-blue-700" : "text-slate-700"}`}>
                    Exam Mode
                  </p>
                  <p className={`text-xs ${selectedMode === "exam" ? "text-blue-600" : "text-slate-500"}`}>
                    Simulate real conditions. Rationales shown only at
                  </p>
                  <p className={`text-xs ${selectedMode === "exam" ? "text-blue-600" : "text-slate-500"}`}>
                    the end.
                  </p>
                </div>
              </div>
            </button>
          </div>

          <button
            type="button"
            onClick={handleStartPractice}
            disabled={isCreatingSession}
            className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white"
          >
            <span className="text-xs">▶</span>
            {isCreatingSession ? "Starting..." : "Start Personalized Practice"}
          </button>
        </aside>
      </div>
    </div>
  );
}
