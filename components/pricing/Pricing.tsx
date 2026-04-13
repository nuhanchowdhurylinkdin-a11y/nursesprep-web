"use client";

import React, { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import Button from "../ui/Button";
import { useGetActivePlansQuery } from "@/redux/features/api/admin/adminSubscriptonApi";

const Pricing = () => {
  const { data: plansRes, isLoading, isError } = useGetActivePlansQuery();

  const rawPlans = plansRes?.data || [];

  // Sort plans by price
  const displayPlans = [...rawPlans].sort((a, b) => parseFloat(a.price) - parseFloat(b.price));


  return (
    <section className="py-20 bg-muted/30 min-h-[600px]">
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


        {/* Loading / Error States */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
            <p className="text-muted-foreground font-medium">Fetching best plans for you...</p>
          </div>
        )}

        {isError && (
          <div className="text-center py-20">
             <p className="text-red-500 font-bold text-lg">Failed to load pricing plans.</p>
             <p className="text-muted-foreground">Please try refreshing the page later.</p>
          </div>
        )}

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 md:max-w-[80vw] mx-auto">
          {!isLoading && displayPlans.map((plan) => {
            const features = [
              plan.unlimited_practice_questions && "Unlimited Practice Questions",
              plan.mock_exams_simulator && "NCLEX-RN® Mock Exam Simulator",
              plan.full_study_library_access && "Access to Full Study Library",
              plan.performance_analytics && "In-depth Performance Analytics",
              ...plan.description.split('\n').filter(Boolean)
            ].filter(Boolean) as string[];

            const isBestValue = plan.plan_type === "annual" || plan.discount_badge_text !== "";

            return (
              <div
                key={plan.id}
                className={`bg-white rounded-3xl p-8 border transition-all duration-300 flex flex-col ${
                  isBestValue
                    ? "border-primary shadow-xl scale-105 relative z-10"
                    : "border-border hover:shadow-lg"
                } `}
              >
                {plan.discount_badge_text && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold px-6 py-1 rounded-full uppercase tracking-widest whitespace-nowrap">
                    {plan.discount_badge_text}
                  </div>
                )}

                <div className="mb-8">
                  <div className="text-md font-medium text-muted-foreground mb-1 tracking-wider uppercase">
                    {plan.name}
                  </div>
                  <div className="text-xl font-bold text-[#0D121B] mb-1">
                    {plan.plan_type.replace('_', ' ')}
                  </div>
                  <div className="flex items-baseline gap-1 pt-4">
                    <span className="text-4xl font-extrabold text-foreground">
                      ${plan.price}
                    </span>
                    <span className="text-muted-foreground text-sm">
                      / {plan.duration_days} days
                    </span>
                  </div>
                </div>

                <Button
                  variant={isBestValue ? "primary" : "outline"}
                  size="lg"
                  className="w-full mb-10 font-bold"
                  href={`/signup?plan=${plan.id}`}
                >
                  {plan.plan_type === "free" || plan.plan_type === "trial" ? "Start Now" : "Get Started"}
                </Button>

                <ul className="space-y-4 mt-auto">
                  {features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 bg-primary/10 rounded-full p-1 text-primary mt-0.5 shrink-0" />
                      <span className="text-sm text-foreground/80 leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {!isLoading && displayPlans.length === 0 && !isError && (
          <div className="text-center py-20 text-muted-foreground">
            No plans available for the selected cycle.
          </div>
        )}
      </div>
    </section>
  );
};

export default Pricing;

