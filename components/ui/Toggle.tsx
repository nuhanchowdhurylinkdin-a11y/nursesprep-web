"use client";

import React from "react";
import { cn } from "@/lib/utils";

type ToggleOption = {
  label: string;
  value: string;
  extra?: React.ReactNode;
};

type ToggleProps = {
  options: ToggleOption[];
  value: string;
  className?: string;
  widthClass?: string; // e.g. 'w-64' or 'w-full'
  onChange: (value: string) => void;
};

const Toggle = ({
  options,
  value,
  onChange,
  className,
  widthClass = "w-full",
}: ToggleProps) => {
  // For sliding effect, calculate left position and width for the active option
  const activeIndex = options.findIndex((option) => option.value === value);
  const optionCount = options.length;

  return (
    <div className={cn("flex justify-center", widthClass)}>
      <div
        className={cn(
          "relative inline-flex bg-white rounded-md p-1 shadow-sm border border-border w-full",
          className,
        )}
        style={{ overflow: "hidden" }}
      >
        {/* Sliding background */}
        <div
          className="absolute top-1 left-1 h-[calc(100%-0.5rem)] rounded-md bg-primary z-0 transition-all duration-300"
          style={{
            width: `calc(${100 / optionCount}% - 0.5rem)`,
            transform: `translateX(calc(${activeIndex} * 100% + ${activeIndex} * 0.5rem))`,
          }}
        />
        {options.map((option, idx) => {
          const isActive = value === option.value;
          return (
            <button
              type="button"
              key={option.value}
              onClick={() => onChange(option.value)}
              className={cn(
                "relative z-10 px-6 py-2 w-full justify-center rounded-md text-sm  font-medium transition-all flex items-center gap-2 duration-300 cursor-pointer",
                isActive
                  ? "text-white"
                  : "text-muted-foreground hover:text-foreground",
              )}
              style={{ width: `calc(100% / ${optionCount})` }}
            >
              {option.label}
              {option.extra && (
                <span
                  className={cn(
                    "text-xs",
                    isActive ? "text-white" : "text-green-500 font-bold",
                  )}
                >
                  {option.extra}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Toggle;
