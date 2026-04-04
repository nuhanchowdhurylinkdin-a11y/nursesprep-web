"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import Button from "../ui/Button";

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">(
    "monthly",
  );

  const plans = [
    {
      name: "Basic",
      price: "0",
      period: "7 days",
      description: "Free Trial",
      buttonText: "Start Trial",
      buttonVariant: "outline" as const,
      features: [
        "Basic question bank (500+)",
        "1 adaptive mock exam",
        "Standard community support",
      ],
      popular: false,
    },
    {
      name: "Professional",
      price: billingCycle === "monthly" ? "29" : "23",
      period: "mo",
      description: "Monthly",
      buttonText: "Get Started",
      buttonVariant: "primary" as const,
      features: [
        "Full library access (5,000+ Qs)",
        "Performance analytics dashboard",
        "Mobile app sync & Offline access",
        "Direct email support",
      ],
      popular: false,
    },
    {
      name: "Ultimate",
      price: "249",
      period: "year",
      description: "Annual",
      buttonText: "Go Pro Annual",
      buttonVariant: "primary" as const,
      features: [
        "Includes everything in Monthly",
        "2 months free ($58 savings)",
        "Full NCLEX-RN® simulator",
        "Priority 24/7 tutor support",
      ],
      popular: true,
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="md:max-w-[80vw] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-foreground mb-3">
            NursePrep Pro Pricing Plans
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose the plan that fits your nursing career goals. Trusted by
            10,000+ Nursing Students.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white rounded-full p-1 shadow-sm border border-border">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-6 py-2 rounded-full text-sm  font-medium transition-all cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-primary text-white shadow"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-6 py-2 rounded-full text-sm  font-medium transition-all flex items-center gap-2 cursor-pointer ${
                billingCycle === "annual"
                  ? "bg-primary text-white shadow"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Annual{" "}
              <span
                className={`${billingCycle === "annual" ? "text-white" : "text-green-500 font-bold"} text-xs`}
              >
                {" "}
                (Save 20%)
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 md:max-w-[80vw] mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-3xl p-8 border transition-all duration-300 ${
                "annual" == plan.description.toLowerCase()
                  ? "border-primary shadow-xl scale-105 relative"
                  : "border-border hover:shadow-lg"
              } `}
            >
              {plan.description === "Annual" && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-6 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}

              <div className="mb-8">
                <div className="text-md font-medium text-muted-foreground mb-1 tracking-wider">
                  {plan.name}
                </div>
                <div className="text-xl font-bold text-[#0D121B]  mb-1">
                  {plan.description}
                </div>
                <div className="flex items-baseline gap-1 pt-4">
                  <span className="text-3xl font-bold text-foreground">
                    ${plan.price}
                  </span>
                  <span className="text-muted-foreground">/{plan.period}</span>
                </div>
              </div>

              <Button
                variant={plan.buttonVariant}
                size="lg"
                className="w-full mb-10"
                href={
                  plan.name === "Free Trial" ? "/signup?trial=true" : "/signup"
                }
              >
                {plan.buttonText}
              </Button>

              <ul className="space-y-4">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 bg-primary rounded-full p-0.5 text-white mt-0.5 shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
