"use client";

import { Settings2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type AdjustDailyGoalSectionProps = {
  allowedOptions: number[];
  currentTarget?: number;
  isSaving: boolean;
  onSave: (target: number) => void;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export default function AdjustDailyGoalSection({
  allowedOptions,
  currentTarget,
  isSaving,
  onSave,
}: AdjustDailyGoalSectionProps) {
  const safeOptions = useMemo(
    () =>
      (allowedOptions.length > 0
        ? Array.from(new Set(allowedOptions))
        : [10, 25, 50, 100, 150, 200]
      ).sort((a, b) => a - b),
    [allowedOptions],
  );

  const minGoal = safeOptions[0];
  const maxGoal = safeOptions[safeOptions.length - 1];

  const initialGoal = useMemo(() => {
    if (currentTarget == null) {
      return minGoal;
    }
    return clamp(currentTarget, minGoal, maxGoal);
  }, [currentTarget, minGoal, maxGoal]);

  const [selectedGoal, setSelectedGoal] = useState(initialGoal);

  useEffect(() => {
    setSelectedGoal(initialGoal);
  }, [initialGoal]);

  const fillPercent =
    maxGoal > minGoal
      ? ((selectedGoal - minGoal) / (maxGoal - minGoal)) * 100
      : 0;

  const handleSave = () => {
    onSave(selectedGoal);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 px-5 py-4 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Settings2 size={16} className="text-primary" />
        <p className="text-sm md:text-md xl:text-lg font-bold text-slate-800">
          Adjust Daily Goal
        </p>
      </div>

      <div className="flex items-center justify-between mb-2">
        <p className="text-xs text-slate-500 font-medium">Daily Questions</p>
        <span className="text-sm md:text-md xl:text-lg font-bold text-slate-800">
          {selectedGoal}
        </span>
      </div>

      <div className="relative mb-3">
        <div className="absolute left-0 right-0 top-[7px] h-1.5 rounded-full bg-slate-200" />
        <div
          className="absolute left-0 top-[7px] h-1.5 rounded-full bg-blue-600 transition-all"
          style={{ width: `${fillPercent}%` }}
        />
        <input
          type="range"
          min={minGoal}
          max={maxGoal}
          step={1}
          value={selectedGoal}
          onChange={(e) => setSelectedGoal(Number(e.target.value))}
          className="relative z-10 w-full appearance-none bg-transparent cursor-pointer"
        />
        <div className="flex justify-between mt-1">
          {safeOptions.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setSelectedGoal(value)}
              className={`text-[10px] ${value === selectedGoal ? "text-primary font-semibold" : "text-slate-300"}`}
            >
              {value}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleSave}
        disabled={isSaving}
        className="w-full bg-primary hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-xs font-semibold py-2.5 rounded-xl transition-colors"
      >
        {isSaving ? "Saving..." : "Save Daily Goal"}
      </button>
    </div>
  );
}
