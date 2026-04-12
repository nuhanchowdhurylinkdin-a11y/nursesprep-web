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
import { useGetCategoriesTopicsQuery } from "@/redux/features/api/admin/adminQuestionsApi";

const categoryIcons = [Pill, Stethoscope, Heart, ShieldPlus];
const topicIcons = [Heart, Beaker, Pill, ShieldPlus];

export default function UserPracticePage() {
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [selectedTopicId, setSelectedTopicId] = useState("");
  const [isRandomized, setIsRandomized] = useState(true);
  const [selectedDifficulty, setSelectedDifficulty] = useState("Beginner");
  const [selectedQuestionCount, setSelectedQuestionCount] = useState("10");
  const [customQuestionCount, setCustomQuestionCount] = useState("");
  const [selectedMode, setSelectedMode] = useState("tutor");

  const { data: categoriesTopicsData, isLoading: isFiltersLoading } = useGetCategoriesTopicsQuery();

  const categories = useMemo(() => categoriesTopicsData?.data.categories ?? [], [categoriesTopicsData?.data.categories]);
  const topics = useMemo(() => categoriesTopicsData?.data.topics ?? [], [categoriesTopicsData?.data.topics]);

  const activeCategoryId = selectedCategoryId || categories[0]?.id || "";
  const activeTopicId = selectedTopicId || topics[0]?.id || "";

  const selectedCategory = useMemo(
    () => categories.find((category) => category.id === activeCategoryId),
    [activeCategoryId, categories],
  );

  const selectedTopic = useMemo(
    () => topics.find((topic) => topic.id === activeTopicId),
    [activeTopicId, topics],
  );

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
                  {(["Beginner", "Intermediate", "Advanced"] as const).map((level) => {
                    const isSelected = selectedDifficulty === level;

                    return (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setSelectedDifficulty(level)}
                        aria-pressed={isSelected}
                        className={`rounded-lg px-3 py-2 transition-colors ${
                          isSelected
                            ? "bg-blue-100 text-blue-700"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {level}
                      </button>
                    );
                  })}
                </div>
              </article>

              <article className="rounded-2xl border border-slate-200 p-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold text-slate-500">Question Count</p>
                    <p className="mt-1 text-3xl font-bold text-slate-900">25 Qs</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500">Estimated Time</p>
                    <p className="mt-1 text-3xl font-bold text-slate-900">30 min</p>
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
                    onClick={() => setSelectedQuestionCount(option)}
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
                    Tutor Mode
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
                  {selectedMode === "exam" && <span className="m-auto h-2 w-2 rounded-full rounded-full bg-blue-600" />}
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
            className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white"
          >
            <span className="text-xs">▶</span>
            Start Personalized Practice
          </button>
        </aside>
      </div>
    </div>
  );
}
