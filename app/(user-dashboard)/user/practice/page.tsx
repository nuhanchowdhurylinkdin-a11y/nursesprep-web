'use client';

import { useMemo, useState } from "react";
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
import { useGetCategoriesTopicsQuery } from "@/redux/features/api/admin/adminQuestionsApi";
import { useCreatePracticeSessionMutation, useSubmitAnswerMutation } from "@/redux/features/api/user/practiceSessionApi";
import { PracticeSessionResponseData } from "@/types/practiceSession";

const categoryIcons = [Pill, Stethoscope, Heart, ShieldPlus];
const topicIcons = [Heart, Beaker, Pill, ShieldPlus];

export default function UserPracticePage() {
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
  const [submitAnswer, { isLoading: isSubmittingAnswer }] = useSubmitAnswerMutation();

  const { data: categoriesTopicsData } = useGetCategoriesTopicsQuery();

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

    const rationales: string[] = [];
    selectedAnswerKeys.forEach((key) => {
      const rationalesByKey: Record<string, string> = {
        A: currentQuestion.rationales.option_a,
        B: currentQuestion.rationales.option_b,
        C: currentQuestion.rationales.option_c,
        D: currentQuestion.rationales.option_d,
      };
      const rationale = rationalesByKey[key.toUpperCase()];
      if (rationale) {
        rationales.push(rationale);
      }
    });

    return rationales.join("\n\n");
  }, [currentQuestion, selectedAnswerKeys]);

  const handleStartPractice = async () => {
    if (!activeCategoryId || !activeTopicId || !activeDifficultyId) {
      toast.error("Please select category, topic, and difficulty.");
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
        license_type: "RN",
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
      toast.success("You've completed this session!");
      setPracticeSession(null);
      setCurrentQuestionIndex(0);
      setSelectedAnswers({});
      setSubmittedQuestions(new Set());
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
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{currentQuestion.explanation_main}</p>
                {selectedRationale && (
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 whitespace-pre-wrap">{selectedRationale}</p>
                )}
              </div>
            )}

            <div className="mt-6 flex gap-3 justify-end">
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
                    {isLastQuestion ? "Complete Session" : "Next Question"}
                    <ChevronRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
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
