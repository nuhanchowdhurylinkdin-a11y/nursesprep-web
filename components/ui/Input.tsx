"use client";

import { cn } from "@/lib/utils";
import React from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightIconClick?: () => void;
  variant?: "default";
};

const Input = ({
  label,
  error,
  icon,
  rightIcon,
  onRightIconClick,
  variant = "default",
  className,
  ...props
}: InputProps) => {
  return (
    <div>
      {label && (
        <label className="block text-sm  font-medium text-gray-700 mb-1.5">
          {label}
        </label>
      )}

      <div className="relative">
        {/* Left Icon */}
        {icon && (
          <div className="absolute left-4 top-1/2  cursor-pointer -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}

        <input
          className={cn(
            "w-full py-2.5 border border-gray-300 rounded-2xl focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all",
            icon ? "pl-11" : "pl-4",
            rightIcon ? "pr-12" : "pr-4",
            error && "border-red-500 focus:ring-red-500 focus:border-red-500",
            className,
          )}
          {...props}
        />

        {/* Right Icon */}
        {rightIcon && (
          <button
            type="button"
            onClick={onRightIconClick}
            className="absolute right-4 top-1/2 cursor-pointer -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            {rightIcon}
          </button>
        )}
      </div>

      {/* Error */}
      {error && <p className="text-red-500 text-sm  mt-1.5">{error}</p>}
    </div>
  );
};

export default Input;
