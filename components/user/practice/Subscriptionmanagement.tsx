"use client";

import React from "react";
import {
  CreditCard,
  ChevronRight,
  RefreshCw,
  AlertCircle,
  Calendar,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import Button from "@/components/ui/Button";

export default function SubscriptionManagement() {
  const handleCancelSubscription = () => {
    if (confirm("Are you sure you want to cancel your subscription?")) {
      toast.error(
        "Subscription cancellation requested. It will take effect at the end of the current billing period.",
      );
    }
  };

  return (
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

        <div className="px-4 py-1.5 mx-auto md:mx-0 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-full border border-emerald-200">
          ACTIVE
        </div>
      </div>

      {/* Current Plan Card */}
      <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 mb-8">
        <div className="flex flex-wrap space-y-2 items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <p className="font-semibold text-gray-900">
                Annual Access - Full NCLEX-RN Prep
              </p>
            </div>

            <div className="mt-4 space-y-1 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar size={16} />
                <span>Next billing: October 12, 2024</span>
              </div>
              <p className="text-muted-foreground ">
                Renewal amount: $149.99 / year
              </p>
            </div>
          </div>

          <Button className="px-5 py-2.5! w-full my-auto bg-primary hover:bg-blue-700 text-white text-sm font-medium rounded-2xl transition-all active:scale-[0.98]">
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
          billing period (Oct 12, 2024). No refunds will be issued for partial
          months.
        </p>
      </div>
    </div>
  );
}
