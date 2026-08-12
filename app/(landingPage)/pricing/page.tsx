import BottomFooter from "@/components/pricing/BottomFooter";
import FeatureComparison from "@/components/pricing/FeatureComparison";
import Pricing from "@/components/pricing/Pricing";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Compare Nurse Prep plans and choose the NCLEX practice and study features that fit your preparation goals.",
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
