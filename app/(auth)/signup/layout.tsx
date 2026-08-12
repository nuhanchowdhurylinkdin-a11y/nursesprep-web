import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Create Your NCLEX Prep Account for RN & LPN | NursesPrep" },
  description: "Join NursesPrep for adaptive NCLEX prep, practice questions, detailed rationales, progress tracking, and complete study tools for RN and LPN students.",
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
