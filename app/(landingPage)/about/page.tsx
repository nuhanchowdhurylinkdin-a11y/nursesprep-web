import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { BadgeCheck, HeartPulse, Target, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us - Nurse Prep",
  description: "Learn about Nurse Prep and our mission to help you prepare with confidence.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-zinc-50">
      {/* Hero */}
      <section className="pt-16 pb-12">
        <div className="max-w-7xl lg:max-w-[80vw] mx-auto px-6">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-1.5 rounded-full text-primary font-bold text-sm">
            <BadgeCheck className="w-5 h-5 fill-primary text-white" />
            About Nurse Prep
          </div>

          <h1 className="text-4xl xl:text-6xl mt-3 max-w-3xl font-bold tracking-normal text-foreground leading-tight">
            Built to help nursing students prepare <span className="text-primary">with confidence</span>
          </h1>

          <p className="mt-4 text-muted-foreground text-lg max-w-2xl">
            Nurse Prep is an education-focused platform designed for simple practice sessions,
            exam-style simulations, and clear performance feedback.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:items-center">
            <Button variant="primary" size="lg" href="/pricing" className="w-full sm:w-fit">
              View Pricing
            </Button>
            <Button variant="outline" size="lg" href="/help-center" className="w-full sm:w-fit">
              Visit Help Center
            </Button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-24">
        <div className="max-w-7xl lg:max-w-[80vw] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white border border-border rounded-3xl p-8 hover:shadow-xl transition-all duration-300 h-full">
              <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <Target className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground mb-3">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                Make NCLEX-style practice simple, structured, and motivating—so you can build
                strong habits and improve steadily.
              </p>
            </div>

            <div className="bg-white border border-border rounded-3xl p-8 hover:shadow-xl transition-all duration-300 h-full">
              <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <HeartPulse className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground mb-3">What You Get</h2>
              <ul className="list-disc pl-5 space-y-2 text-muted-foreground leading-relaxed">
                <li>Practice by category and topic</li>
                <li>Exam-style simulations</li>
                <li>Results and history to track progress</li>
                <li>Resume in-progress sessions (when available)</li>
              </ul>
            </div>

            <div className="bg-white border border-border rounded-3xl p-8 hover:shadow-xl transition-all duration-300 h-full">
              <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground mb-3">Our Approach</h2>
              <p className="text-muted-foreground leading-relaxed">
                Keep the experience clean and focused: less time navigating, more time practicing.
                Use feedback to spot weak areas and reinforce what matters.
              </p>
            </div>
          </div>

          <div className="mt-8 bg-white border border-border rounded-3xl p-8">
            <h3 className="text-xl font-semibold text-foreground mb-2">Need help?</h3>
            <p className="text-muted-foreground leading-relaxed">
              Visit the <Link href="/help-center" className="text-primary font-semibold hover:underline">Help Center</Link> for common questions.
            </p>
          </div>

          <div className="mt-6 bg-white border border-border rounded-3xl p-8">
            <h3 className="text-xl font-semibold text-foreground mb-2">Disclaimer</h3>
            <p className="text-muted-foreground leading-relaxed">
              Nurse Prep is an educational tool and does not provide medical advice. NCLEX is
              a registered trademark of the National Council of State Boards of Nursing (NCSBN).
              Nurse Prep is not affiliated with or endorsed by the NCSBN.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
