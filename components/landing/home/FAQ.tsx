"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How does the adaptive learning work?",
      answer:
        "Our AI-powered system analyzes your performance in real-time and automatically adjusts question difficulty and focus areas to help you improve faster.",
    },
    {
      question: "Can I switch between LPN and RN tracks?",
      answer:
        "Yes! You can switch between LPN and RN specialized curricula anytime from your dashboard without losing your progress.",
    },
    {
      question: "Is there a mobile app?",
      answer:
        "Yes, NursePrep Pro is fully optimized for mobile browsers. A native mobile app is currently in development and will be available soon.",
    },
    {
      question: "What is the 'Pass Guarantee'?",
      answer:
        "If you complete the full program and don't pass your NCLEX on your first attempt, we'll refund your subscription and provide additional support until you pass.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white space-y-6 md:space-y-28">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-lg">
            Everything you need to know about preparing with NursePrep Pro.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-border  rounded-2xl overflow-hidden bg-white"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 flex items-center cursor-pointer justify-between text-left bg-muted/50 transition-colors"
              >
                <span className="font-medium text-lg text-foreground pr-8">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-muted-foreground transition-transform duration-300 shrink-0 cursor-pointer ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`px-8 overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-48 pb-6" : "max-h-0"
                }`}
              >
                <p className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-6  mt-10">
        <div className="bg-card-foreground rounded-3xl py-16 px-8 md:px-16 text-center text-white">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Ready to become a licensed nurse?
          </h2>
          <p className="text-gray-400 text-sm  lg:text-xl max-w-2xl mx-auto mb-10">
            Join thousands of students who have mastered the NCLEX with
            NursePrep Pro. Start your journey today.
          </p>

          <div className="flex flex-col items-center gap-4">
            <Link
              href="/signup"
              className="bg-[#2563EB] hover:bg-blue-600 transition-colors text-white font-semibold text-lg px-10 py-4 rounded-2xl inline-flex items-center justify-center min-w-[280px]"
            >
              Start Free Trial Now
            </Link>
            <p className="text-gray-400 text-sm ">
              No credit card required • Instant access
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
