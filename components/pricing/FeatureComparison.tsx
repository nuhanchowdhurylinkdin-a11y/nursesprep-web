import React from "react";
import { Check, Minus } from "lucide-react";

const FeatureComparison = () => {
  const features = [
    {
      name: "Question Bank Size",
      description: "Number of practice questions available",
      free: "500 questions",
      pro: "5,000+ questions",
    },
    {
      name: "Adaptive Learning",
      description: "AI-driven difficulty adjustment",
      free: "—",
      pro: "check",
    },
    {
      description: "In-depth clinical scenario analysis",
      name: "Next-Gen Case Studies",
      free: "Limited (2)",
      pro: "Unlimited",
    },
    {
      name: "Expert Rationales",
      description: "Detailed explanations for every answer",
      free: "check",
      pro: "check",
    },
    {
      name: "Content Updates",
      description: "Weekly library refreshes",
      free: "—",
      pro: "check",
    },
    {
      name: "NCLEX-RN® Simulator",
      description: "Full exam simulation with passing probability",
      free: "—",
      pro: "Yes (Annual Only)",
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-zinc-50">
      <div className="max-w-7xl md:max-w-[80vw] mx-auto px-4 sm:px-6 md:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-3">
            Compare Features
          </h2>
          <p className="text-sm  sm:text-base md:text-lg text-muted-foreground">
            A deep dive into why Pro is the choice for serious candidates.
          </p>
        </div>

        {/* Table */}
        <div className="bg-white border border-border rounded-3xl overflow-hidden">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-162.5 table-fixed">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 sm:py-5 md:py-6 px-4 sm:px-6 md:px-8 w-[40%] font-medium text-muted-foreground">
                    Feature
                  </th>
                  <th className="text-center py-4 sm:py-5 md:py-6 px-4 sm:px-6 md:px-8 font-medium text-muted-foreground">
                    Free Trial
                  </th>
                  <th className="text-center py-4 sm:py-5 md:py-6 px-4 sm:px-6 md:px-8 font-medium text-primary">
                    Pro (Monthly/Annual)
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-border">
                {features.map((feature, index) => (
                  <tr
                    key={index}
                    className="hover:bg-muted/50 transition-colors"
                  >
                    {/* Feature */}
                    <td className="py-4 sm:py-5 md:py-6 px-4 sm:px-6 md:px-8 w-[40%] font-medium text-foreground wrap-break-word">
                      {feature.name}
                      <p className="text-xs text-muted-foreground mt-1">
                        {feature.description}
                      </p>
                    </td>

                    {/* Free */}
                    <td className="py-4 sm:py-5 md:py-6 px-4 sm:px-6 md:px-8 text-center text-muted-foreground">
                      {feature.free === "—" ? (
                        <Minus className="w-5 h-5 mx-auto text-muted-foreground/70" />
                      ) : feature.free === "check" ? (
                        <Check className="w-5 h-5 bg-primary rounded-full p-0.5 text-white mx-auto" />
                      ) : (
                        <span>{feature.free}</span>
                      )}
                    </td>

                    {/* Pro */}
                    <td className="py-4 sm:py-5 md:py-6 px-4 sm:px-6 md:px-8 text-center">
                      {feature.pro === "—" ? (
                        <Minus className="w-5 h-5 mx-auto text-muted-foreground/70" />
                      ) : feature.pro.includes("Yes") ||
                        feature.pro.includes("Unlimited") ||
                        feature.pro === "check" ? (
                        <Check className="w-5 h-5 bg-primary rounded-full p-0.5 text-white mx-auto" />
                      ) : (
                        <span className="text-muted-foreground">
                          {feature.pro}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Support Section */}
        <div className="text-center mt-12 sm:mt-16">
          <h3 className="text-xl sm:text-2xl font-semibold mb-2">
            Have more questions?
          </h3>
          <p className="text-sm  sm:text-base text-muted-foreground mb-6">
            Our support team is online 24/7 to help you choose the right path.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="text-primary font-medium hover:underline"
            >
              Contact Support
            </a>
            <a
              href="/faqs"
              className="text-primary font-medium hover:underline"
            >
              Read FAQ
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureComparison;
