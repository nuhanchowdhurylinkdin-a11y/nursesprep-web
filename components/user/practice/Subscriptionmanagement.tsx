"use client";

import React, { useState } from "react";
import {
  CreditCard,
  ChevronRight,
  RefreshCw,
  Wallet,
  Calendar,
  X,
} from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import Button from "@/components/ui/Button";
import { User } from "@/types/user";
import LicensePath from "./Licensepath";

interface SubscriptionManagementProps {
  user?: User;
}

export default function SubscriptionManagement({ user }: SubscriptionManagementProps) {
  const [showLicenseModal, setShowLicenseModal] = useState(false);
  
  const activeSubscription = user?.subscriptions?.find((s) => s.is_active);
  const plan = activeSubscription?.plan;
  
  const handleCancelSubscription = () => {
    if (confirm("Are you sure you want to cancel your subscription?")) {
      toast.error(
        "Subscription cancellation requested. It will take effect at the end of the current billing period.",
      );
    }
  };

  const nextBillingDate = activeSubscription?.expiry_date 
    ? new Date(activeSubscription.expiry_date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
    : "N/A";

  return (
    <>
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
        {/* Header */}
        <div className="flex items-center flex-wrap justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center">
              <Wallet size={22} className="text-blue-600" />
            </div>
            <div>
              <h2 className="text-md md:text-xl font-bold text-gray-900">
                Subscription Management
              </h2>
            </div>
          </div>

          <div className={`px-4 py-1.5 mx-auto md:mx-0 ${activeSubscription?.is_active ? "bg-emerald-100 text-emerald-700 border-emerald-200" : "bg-gray-100 text-gray-700 border-gray-200"} text-xs font-semibold rounded-full border`}>
            {activeSubscription?.status?.toUpperCase() || "INACTIVE"}
          </div>
        </div>

        {/* Current Plan Card */}
        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 mb-8">
          <div className="flex flex-wrap space-y-2 items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-gray-900">
                  {plan?.name || "Free Access"} - {user?.license_type?.license_name || "N/A"} Prep
                </p>
              </div>

              <div className="mt-4 space-y-1 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar size={16} />
                  <span>Next billing: {nextBillingDate}</span>
                </div>
                <p className="text-muted-foreground ">
                  Renewal amount: ${plan?.price || "0.00"} / {plan?.plan_type === "annual" ? "year" : "month"}
                </p>
              </div>
            </div>

            <Button 
              onClick={() => setShowLicenseModal(true)}
              className="px-5 py-2.5! w-full my-auto bg-primary hover:bg-blue-700 text-white text-sm font-medium rounded-2xl transition-all active:scale-[0.98]"
            >
              Change Plan
            </Button>
          </div>
        </div>

        {/* Management Options */}
        <div className="space-y-1 mb-8">
          {/* Billing History */}
          <Link
            href="/dashboard/billing"
            className="group flex items-center justify-between px-6 py-5 bg-white border border-gray-100 hover:border-gray-200 rounded-2xl transition-all hover:shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center">
                <RefreshCw
                  size={20}
                  className="text-gray-500 group-hover:text-primary transition-colors"
                />
              </div>
              <div>
                <p className="font-medium text-gray-900">View Billing History</p>
                <p className="text-xs text-muted-foreground">
                  Download invoices and payment records
                </p>
              </div>
            </div>
            <ChevronRight
              size={20}
              className="text-gray-400 group-hover:text-gray-600 transition-colors"
            />
          </Link>

          {/* Payment Method */}
          <div className="flex flex-wrap items-center justify-between px-6 py-5 bg-white border border-gray-100 hover:border-gray-200 rounded-2xl transition-all hover:shadow-sm">
            <div className="flex  items-center gap-4">
              <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center">
                <CreditCard size={20} className="text-gray-500" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Visa •••• 4242</p>
                <p className="text-xs text-muted-foreground">Expires 12/2026</p>
              </div>
            </div>
            <button className="text-sm font-medium text-primary hover:text-blue-700 transition-colors mx-auto m-4 md:m-0">
              Update Card
            </button>
          </div>
        </div>

        {/* Cancel Subscription */}
        <div className="pt-6  flex justify-center items-center flex-col">
          <button
            onClick={handleCancelSubscription}
            className="flex justify-center text-center items-center gap-2 text-red-600 hover:text-red-700 font-medium text-sm transition-colors group"
          >
            <span>Cancel Subscription</span>
          </button>
          <p className="text-xs text-center text-muted-foreground mt-2 leading-relaxed">
            Your subscription will remain active until the end of the current
            billing period. No refunds will be issued for partial
            months.
          </p>
        </div>
      </div>

      {/* License Modal */}
      {showLicenseModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowLicenseModal(false)} />
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <button 
              onClick={() => setShowLicenseModal(false)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors z-10"
            >
              <X size={20} />
            </button>
            <div className="p-2">
              <LicensePath />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
