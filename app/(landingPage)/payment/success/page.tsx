"use client";

import { CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function PaymentSuccessPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/user");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
        <CheckCircle2 className="mx-auto mb-4 h-20 w-20 text-green-500" />

        <h1 className="text-3xl font-bold text-gray-900">
          Payment Successful
        </h1>

        <p className="mt-3 text-gray-600">
          Thank you! Your payment has been completed successfully.
        </p>

        <p className="mt-2 text-sm text-gray-500">
          Redirecting to your dashboard...
        </p>

        <button
          onClick={() => router.replace("/dashboard")}
          className="mt-8 w-full rounded-lg bg-black px-5 py-3 font-medium text-white transition hover:opacity-90"
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}