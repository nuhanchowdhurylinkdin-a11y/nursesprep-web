import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "NCLEX Prep Student Login & Dashboard | NursesPrep" },
  description: "Log in to NursesPrep to access your NCLEX prep dashboard, adaptive study tools, 5,000+ practice questions, detailed rationales, and performance insights.",
  robots: { index: false, follow: false },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
