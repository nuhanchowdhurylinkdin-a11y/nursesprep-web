import FAQ from "@/components/landing/home/FAQ";
import Features from "@/components/landing/home/Features";
import HeroSection from "@/components/landing/home/HeroSection";
import HowItWorks from "@/components/landing/home/HowItWorks";
import StatsAndTestimonials from "@/components/landing/home/StatsAndTestimonials";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "NCLEX Prep for RN & LPN Practice Questions | NursesPrep" },
  description:
    "Get ready for the NCLEX with RN and LPN prep, practice questions, detailed rationales, adaptive tests, and NGN-focused study tools from Nurse Prep.",
};

export default function Home() {
  return (
    <main>
      <HeroSection />
      <HowItWorks />
      <Features />
      <StatsAndTestimonials />
      <FAQ />
      <Footer />
    </main>
  );
}
