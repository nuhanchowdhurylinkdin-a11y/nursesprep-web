"use client";

import BillingStats from "@/components/user/billings/Billingstats";
import PaymentMethod from "@/components/user/billings/Paymentmethod";
import BillingHistory from "@/components/user/billings/Billinghistory";
import BillingFooter from "@/components/user/billings/Billingfooter";
import { useGetProfileQuery } from "@/redux/features/api/auth/authApi";
import { Loader2 } from "lucide-react";

export default function BillingPage() {
  const { data: profileData, isLoading, isError } = useGetProfileQuery();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  if (isError || !profileData?.data) {
    return (
      <div className="flex items-center justify-center min-h-[400px] text-red-500">
        Error loading billing information. Please try again later.
      </div>
    );
  }

  const user = profileData.data;

  return (
    <div className=" mx-auto flex flex-col gap-6">
      {/* Page heading */}
      <div>
        <h1 className="text-xl font-bold text-slate-800 mb-1">Billing &amp; Invoices</h1>
        <p className="text-sm text-slate-400">
          Manage your subscription, update payment methods, and download your transaction history.
        </p>
      </div>

      {/* 3 stat cards */}
      <BillingStats user={user} />

      {/* Payment method */}
      <PaymentMethod />

      {/* Invoice table */}
      <BillingHistory subscriptions={user.subscriptions} />

      {/* Footer */}
      <BillingFooter />
    </div>
  );
}