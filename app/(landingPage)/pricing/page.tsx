import BottomFooter from "@/components/pricing/BottomFooter";
import FeatureComparison from "@/components/pricing/FeatureComparison";
import Pricing from "@/components/pricing/Pricing";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "NCLEX Prep Pricing Plans & Practice Access | NursesPrep" },
  description:
    "Compare NursesPrep NCLEX prep plans with practice questions, adaptive learning, expert rationales, case studies, and NCLEX-RN exam simulation feature.",
};
export default function PricingPage() {
  return (
    <div>
      <Pricing />
      <FeatureComparison />
      <BottomFooter />
    </div>
  );
}
