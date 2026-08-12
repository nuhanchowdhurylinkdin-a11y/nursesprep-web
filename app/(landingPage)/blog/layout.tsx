import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NCLEX Study Blog",
  description:
    "Read practical NCLEX study tips, nursing insights, and exam preparation guidance from Nurse Prep.",
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
