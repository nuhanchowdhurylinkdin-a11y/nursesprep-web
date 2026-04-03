import React from "react";
import { User, FileQuestionMark } from "lucide-react";
import Image from "next/image";

const HowItWorks = () => {
  const steps = [
    {
      icon: <User className="w-8 h-8 text-primary fill-blue-700" />,
      step: "Step 1",
      title: "Choose your track",
      description: "LPN or RN specialized curriculum.",
    },
    {
      icon: <FileQuestionMark className="w-8 h-8 text-white fill-blue-700" />,
      step: "Step 2",
      title: "Practice with 5,000+ NCLEX-style questions.",
      description: "",
    },
    {
      icon: (
        <Image
          src="/icons/home/psychology.svg"
          alt="Rationale Icon"
          width={32}
          height={32}
        />
      ),
      step: "Step 3",
      title: "Review detailed rationales",
      description: "for every single answer.",
    },
    {
      icon: (
        <Image
          src="/icons/home/insights.svg"
          alt="Rationale Icon"
          width={32}
          height={32}
        />
      ),
      step: "Step 4",
      title: "Track progress with real-time",
      description: "performance analytics.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl lg:max-w-[80vw] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-foreground mb-3">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            Master the material in four simple steps
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, index) => (
            <div
              key={index}
              className="bg-white flex flex-col items-center text-center rounded-3xl p-8 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-16 h-16  bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                {item.icon}
              </div>

              <div className="font-semibold text-primary mb-2 text-lg">
                {item.step}
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {item.title} :{item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
