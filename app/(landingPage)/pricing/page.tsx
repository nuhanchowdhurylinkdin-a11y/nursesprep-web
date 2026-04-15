import BottomFooter from "@/components/pricing/BottomFooter";
import FeatureComparison from "@/components/pricing/FeatureComparison";
import Pricing from "@/components/pricing/Pricing";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing - Nurse Prep ",
  description:
    "Welcome to our Next.js 16 template with TypeScript and Tailwind CSS",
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
