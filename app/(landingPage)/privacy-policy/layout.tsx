import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy & Data Protection Information | NursesPrep" },
  description: "Learn how NursesPrep collects, uses, protects, and manages your personal information while you use our NCLEX prep platform, services, and study tools.",
};

export default function PrivacyPolicyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
