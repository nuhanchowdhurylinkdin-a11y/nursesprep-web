"use client";

import { useState } from "react";
import { BookOpen, Info, CheckCircle, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import Image from "next/image";
import { useGetActivePlansQuery } from "@/redux/features/api/admin/adminSubscriptonApi";
import { useCreateCheckoutSessionMutation } from "@/redux/features/api/user/paymentApi";

export default function LicensePath() {
  const { data: plansData, isLoading: isLoadingPlans } = useGetActivePlansQuery();
  const plans = plansData?.data || [];

  const [selectedPlanId, setSelectedPlanId] = useState<string>("");
  const [createCheckoutSession, { isLoading: isUpdating }] = useCreateCheckoutSessionMutation();
  const [isUpdated, setIsUpdated] = useState(false);

  // Set default selection when plans load
  if (plans.length > 0 && !selectedPlanId) {
    setSelectedPlanId(plans[0].id);
  }

  const handleConfirm = async () => {
    if (!selectedPlanId) return;

    try {
      const res = await createCheckoutSession({ planId: selectedPlanId }).unwrap();
      if (res.success && res.data.checkout_url) {
        toast.success("Redirecting to checkout...");
        window.location.href = res.data.checkout_url;
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to create checkout session");
    }
  };

  return (
    <div className="bg-white   rounded-3xl border border-gray-100 shadow-sm p-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center">
          <BookOpen size={22} className="text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900">License Path</h2>
          <p className="text-sm text-muted-foreground">
            Changing your license path will update study materials, questions, and progress tracking.
          </p>
        </div>
      </div>

      {/* Warning Banner */}
      <div className="flex gap-3 bg-[#EFF6FF] border border-[#EFF6FF] rounded-2xl p-4 mb-8">
        <Info size={20} className="text-[#1E40AF] mt-0.5 shrink-0" />
        <div className="text-sm text-[#1E40AF] leading-relaxed">
          This change will reset your current progress metrics to align with the new exam focus.
        </div>
      </div>

      {/* Path Selection */}
      <div className="space-y-3 mb-8">
        {isLoadingPlans ? (
          <div className="flex justify-center py-8">
            <Loader2 className="animate-spin text-primary" size={32} />
          </div>
        ) : plans.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No active plans available.
          </div>
        ) : (
          plans.map((plan) => {
            const isActive = selectedPlanId === plan.id;

            return (
              <button
                key={plan.id}
                onClick={() => setSelectedPlanId(plan.id)}
                className={`w-full flex items-center gap-4 px-6 py-5 rounded-2xl border-2 cursor-pointer transition-all text-left group
                  ${isActive
                    ? " border-primary shadow-sm bg-blue-50"
                    : "bg-white border-gray-200 hover:border-gray-300 hover:shadow-sm"
                  }`}
              >
                {/* Icon */}
                <div
                  className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-white shrink-0"
                >
                  <Image src="/images/logo.png" alt="Logo" width={160} height={200} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p
                    className={`font-semibold text-base transition-colors text-gray-950 font-bold`}
                  >
                    {plan.name}
                  </p>
                  <p
                    className={`text-sm mt-1 transition-colors text-muted-foreground line-clamp-2`}
                  >
                    {plan.description}
                  </p>
                  <p className="text-xs font-bold text-primary mt-1">
                    ${plan.price} / {plan.plan_type}
                  </p>
                </div>

                {/* Radio Indicator */}
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all
                    ${isActive
                      ? "border-white bg-white"
                      : "border-gray-300 group-hover:border-gray-400"
                    }`}
                >
                  {isActive && (
                    <div className="w-3 h-3 rounded-full bg-primary" />
                  )}
                </div>
              </button>
            );
          })
        )}
      </div>

      <button
        onClick={handleConfirm}
        disabled={isUpdating || plans.length === 0}
        className={`w-full cursor-pointer py-4 rounded-2xl text-base font-semibold flex items-center justify-center gap-3 transition-all
          ${isUpdated
            ? "bg-emerald-500 hover:bg-emerald-600 text-white"
            : "bg-primary hover:bg-blue-700 text-white"
          } disabled:opacity-70 disabled:cursor-not-allowed`}
      >
        {isUpdating ? (
          <>
            <Loader2 className="animate-spin" size={20} />
            Redirecting to Checkout...
          </>
        ) : isUpdated ? (
          <>
            <CheckCircle size={20} />
            Payment Session Created!
          </>
        ) : (
          "Proceed to Payment"
        )}
      </button>

    </div>
  );
}
