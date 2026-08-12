import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Review the terms and conditions that govern your use of Nurse Prep services.",
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
