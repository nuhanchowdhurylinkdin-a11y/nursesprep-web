import React from "react";
import { Clock12, Lightbulb, FileChartColumnIncreasing } from "lucide-react";
import Image from "next/image";

const Features = () => {
  const features = [
    {
      icon: (
        <Image
          src="/icons/home/play_lesson.svg"
          alt="Rationale Icon"
          width={32}
          height={32}
        />
      ),
      title: "Practice Mode",
      description:
        "Customize question sets by category, difficulty, or unused questions to focus your study time.",
    },
    {
      icon: <Clock12 className="w-7 h-7 fill-primary text-white" />,
      title: "Exam Mode",
      description:
        "Simulate the real testing environment with timed sessions and the same interface you'll see on test day.",
    },
    {
      icon: <Lightbulb className="w-7 h-7 fill-primary" />,
      title: "Detailed Rationales",
      description:
        "Go beyond 'right or wrong' with in-depth explanations and visual aids for every single concept.",
    },

    {
      icon: (
        <FileChartColumnIncreasing className="w-7 h-7 fill-primary text-white" />
      ),
      title: "Progress Reports",
      description:
        "Visual data points showing your mastery across various nursing disciplines and subject areas.",
    },
    {
      icon: (
        <Image
          src="/icons/home/auto_fix_high.svg"
          alt="Rationale Icon"
          width={32}
          height={32}
        />
      ),
      title: "Adaptive Learning",
      description:
        "Our AI adjusts difficulty in real-time based on your performance to maximize learning efficiency.",
    },
    {
      icon: (
        <Image
          src="/icons/home/library_books.svg"
          alt="Rationale Icon"
          width={32}
          height={32}
        />
      ),
      title: "Resource Library",
      description:
        "Access a curated database of cheat sheets, mnemonics, and pharmacology summaries.",
    },
  ];

  return (
    <section className="py-20 bg-muted/50">
      <div className="max-w-[80vw] mx-auto px-2 md:px-6">
        {/* Header */}
        <div className="text-center md:text-left mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-foreground mb-4">
            Everything you need to succeed
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl ">
            The most comprehensive suite of tools built specifically for the
            Next Generation NCLEX (NGN).
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white border border-border rounded-3xl p-8 hover:shadow-xl transition-all duration-300 group h-full"
            >
              <div className="w-8 h-8 mb-2 text-primary rounded-2xl flex items-center justify-center  group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-semibold text-foreground mb-4">
                {feature.title}
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
