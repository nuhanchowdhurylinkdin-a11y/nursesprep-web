import Navbar from "@/components/layout/Navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Nurse Prep | Your NCLEX Preparation Companion",
    template: "%s | Nurse Prep",
  },
  description:
    "Build NCLEX confidence with realistic practice exams, focused study resources, and clear performance insights.",
};

export default function LandingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
    </>
  );
}
