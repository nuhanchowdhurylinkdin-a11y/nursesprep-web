"use client";

import React, { useState } from "react";
import { BookOpen, Info, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";

const PATHS = [
  {
    id: "rn",
    label: "RN Candidate",
    sub: "Registered Nurse NCLEX-RN curriculum",
    icon: "🩺",
  },
  {
    id: "lpn",
    label: "LPN Candidate",
    sub: "Licensed Practical Nurse NCLEX-PN curriculum",
    icon: "💊",
  },
];

export default function LicensePath() {
  const [selected, setSelected] = useState<"rn" | "lpn">("rn");
  const [isUpdating, setIsUpdating] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);

  const handleConfirm = async () => {
    setIsUpdating(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1400));

    setIsUpdating(false);
    setIsUpdated(true);

    toast.success("Curriculum updated successfully!");

    // Reset success state after 3 seconds
    setTimeout(() => setIsUpdated(false), 3000);
  };

  return (
    <div className="bg-white   rounded-3xl border border-gray-100 shadow-sm p-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center">
          <BookOpen size={22} className="text-blue-600" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900">License Path</h2>
          <p className="text-sm text-muted-foreground">
            Choose your exam track
          </p>
        </div>
      </div>

      {/* Warning Banner */}
      <div className="flex gap-3 bg-amber-50 border border-amber-100 rounded-2xl p-4 mb-8">
        <Info size={20} className="text-amber-600 mt-0.5 shrink-0" />
        <div className="text-sm text-amber-700 leading-relaxed">
          Changing your license path will reset your current progress metrics
          and update all study materials, questions, and analytics to match the
          new track.
        </div>
      </div>

      {/* Path Selection */}
      <div className="space-y-3 mb-8">
        {PATHS.map(({ id, label, sub, icon }) => {
          const isActive = selected === id;

          return (
            <button
              key={id}
              onClick={() => setSelected(id as "rn" | "lpn")}
              className={`w-full flex items-center gap-4 px-6 py-5 rounded-2xl border transition-all text-left group
                ${
                  isActive
                    ? "bg-primary border-primary shadow-sm"
                    : "bg-white border-gray-200 hover:border-gray-300 hover:shadow-sm"
                }`}
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-all
                  ${isActive ? "bg-white/20 text-white" : "bg-gray-100 text-gray-600 group-hover:bg-gray-200"}`}
              >
                {icon}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p
                  className={`font-semibold text-base transition-colors ${isActive ? "text-white" : "text-gray-900"}`}
                >
                  {label}
                </p>
                <p
                  className={`text-sm mt-1 transition-colors ${isActive ? "text-blue-100" : "text-muted-foreground"}`}
                >
                  {sub}
                </p>
              </div>

              {/* Radio Indicator */}
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all
                  ${
                    isActive
                      ? "border-white bg-white"
                      : "border-gray-300 group-hover:border-gray-400"
                  }`}
              >
                {isActive && (
                  <div className="w-3 h-3 rounded-full bg-primary" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Confirm Button */}
      <button
        onClick={handleConfirm}
        disabled={isUpdating}
        className={`w-full py-4 rounded-2xl text-base font-semibold flex items-center justify-center gap-3 transition-all
          ${
            isUpdated
              ? "bg-emerald-500 hover:bg-emerald-600 text-white"
              : "bg-primary hover:bg-blue-700 text-white"
          } disabled:opacity-70 disabled:cursor-not-allowed`}
      >
        {isUpdating ? (
          <>Updating Curriculum...</>
        ) : isUpdated ? (
          <>
            <CheckCircle size={20} />
            Curriculum Updated Successfully!
          </>
        ) : (
          "Confirm & Update Curriculum"
        )}
      </button>

      <p className="text-center text-xs text-muted-foreground mt-4">
        This action cannot be undone immediately
      </p>
    </div>
  );
}
