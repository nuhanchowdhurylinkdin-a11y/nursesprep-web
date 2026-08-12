import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment Canceled",
  description: "Your Nurse Prep payment was canceled and no charge was completed.",
  robots: { index: false, follow: false },
};

export default function PaymentCancelLayout({ children }: { children: React.ReactNode }) {
  return children;
}
