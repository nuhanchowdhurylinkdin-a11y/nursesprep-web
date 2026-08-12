import FAQ from "@/components/landing/home/FAQ";
import Features from "@/components/landing/home/Features";
import HeroSection from "@/components/landing/home/HeroSection";
import HowItWorks from "@/components/landing/home/HowItWorks";
import StatsAndTestimonials from "@/components/landing/home/StatsAndTestimonials";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NCLEX Practice Exams & Study Resources",
  description:
    "Prepare for the NCLEX with realistic practice exams, focused study resources, and performance insights that help you study with confidence.",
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
