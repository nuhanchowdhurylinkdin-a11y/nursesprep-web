import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verify Your Account",
  description: "Verify your email address to activate your Nurse Prep account.",
  robots: { index: false, follow: false },
};

export default function VerifyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
