import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import { BadgeCheck, Mail, MessageCircleWarning, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: { absolute: "Contact NCLEX Prep Support for RN & LPN | NursesPrep" },
  description: "Contact NursesPrep for help with NCLEX prep account access, billing questions, technical issues, and support for RN and LPN study resources.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-zinc-50">
      {/* Hero */}
      <section className="pt-16 pb-12">
        <div className="max-w-7xl lg:max-w-[80vw] mx-auto px-6">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-1.5 rounded-full text-primary font-bold text-sm">
            <BadgeCheck className="w-5 h-5 fill-primary text-white" />
            Contact Support
          </div>

          <h1 className="text-4xl xl:text-6xl mt-3 max-w-3xl font-bold tracking-normal text-foreground leading-tight">
            We’re here to help
          </h1>

          <p className="mt-4 text-muted-foreground text-lg max-w-2xl">
            For account access, billing questions, or technical issues, use the options below.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:items-center">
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
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">Email</h2>
              <p className="text-muted-foreground leading-relaxed">
                Support email:{" "}
                <a
                  href="mailto:support@nursesprep.com"
                  className="font-semibold text-foreground hover:underline"
                >
                  support@nursesprep.com
                </a>
              </p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Please include your device type (iOS/Android/Web) and any screenshots.
              </p>
            </div>

            <div className="bg-white border border-border rounded-3xl p-8 hover:shadow-xl transition-all duration-300 h-full">
              <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">Response Time</h2>
              <p className="text-muted-foreground leading-relaxed">
                We typically respond within 1–2 business days.
              </p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                If your issue is urgent, check the Help Center first for quick fixes.
              </p>
            </div>

            <div className="bg-white border border-border rounded-3xl p-8 hover:shadow-xl transition-all duration-300 h-full">
              <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <MessageCircleWarning className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">Billing & Refunds</h2>
              <p className="text-muted-foreground leading-relaxed">
                If you subscribed through the App Store or Google Play, billing and refunds are managed by Apple/Google.
              </p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                We can help with access issues, but we can’t directly issue App Store/Google Play refunds.
              </p>
            </div>
          </div>

          <div className="mt-6 bg-white border border-border rounded-3xl p-8">
            <h3 className="text-xl font-semibold text-foreground mb-2">Policies</h3>
            <p className="text-muted-foreground leading-relaxed">
              <Link href="/privacy-policy" className="text-primary font-semibold hover:underline">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link href="/terms-and-condition" className="text-primary font-semibold hover:underline">
                Terms of Service
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
