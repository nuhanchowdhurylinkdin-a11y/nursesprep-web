import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create an Account",
  description: "Create your Nurse Prep account and start preparing for the NCLEX.",
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
