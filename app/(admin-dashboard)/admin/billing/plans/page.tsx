"use client";

import Link from "next/link";
import { Plus, Pencil, Trash2, Info, Loader2, CreditCard } from "lucide-react";
import BillingLayout from "@/components/layout/BillingLayout";
import { useGetActivePlansQuery } from "@/redux/features/api/admin/adminSubscriptonApi";

function VisibilityBadge({ v }: { v: "Public" | "Hidden" }) {
  return (
    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border w-fit
      ${v === "Public" ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-slate-100 text-slate-500 border-slate-200"}`}>
      {v}
    </span>
  );
}

const planTypeLabels: Record<string, string> = {
  free: "Free",
  trial: "Trial",
  weekly: "Weekly",
  quarterly: "Quarterly",
  half_yearly: "6 Months",
  annual: "Yearly",
  lifetime: "Lifetime",
};

export default function SubscriptionPlansPage() {
  const { data: plansResponse, isLoading, isError } = useGetActivePlansQuery();
  const plans = plansResponse?.data || [];

  return (
    <BillingLayout activeTab="Subscription Plans">
      <div className="flex flex-col gap-5 px-4 py-6 md:px-12 lg:px-28">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Subscription Plans</h1>
            <p className="text-sm text-slate-400 mt-0.5">Manage and configure available billing options for users.</p>
          </div>
          <Link href="/admin/billing/plans/create"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-sm">
            <Plus size={14} /> Create New Plan
          </Link>
        </div>

        {/* Table */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              <div className="grid grid-cols-[2fr_1fr_1.2fr_1fr_1.5fr_auto] gap-3 px-5 py-3 border-b border-slate-100">
                {["Plan Name", "Price", "Billing Cycle", "Status", "Integration", "Actions"].map((h) => (
                  <p key={h} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</p>
                ))}
              </div>
              <div className="divide-y divide-slate-50 min-h-[100px] flex flex-col">
                {isLoading && (
                  <div className="flex items-center justify-center py-10">
                    <Loader2 className="w-6 h-6 animate-spin text-primary" />
                  </div>
                )}
                
                {isError && (
                  <div className="flex items-center justify-center py-10 text-red-500 text-xs font-semibold">
                    Failed to load subscription plans.
                  </div>
                )}

                {!isLoading && plans.length === 0 && !isError && (
                  <div className="flex items-center justify-center py-10 text-slate-400 text-xs font-semibold">
                    No active plans found.
                  </div>
                )}

                {plans.map((plan) => (
                  <div key={plan.id} className="grid grid-cols-[2fr_1fr_1.2fr_1fr_1.5fr_auto] gap-3 items-center px-5 py-4 hover:bg-slate-50/60 transition-colors">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center text-primary shrink-0">
                        <CreditCard size={14} />
                      </div>
                      <span className="text-xs font-bold text-slate-800 truncate">{plan.name}</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-700">${plan.price}</span>
                    <span className="text-xs text-slate-600">{planTypeLabels[plan.plan_type] || plan.plan_type}</span>
                    <VisibilityBadge v={plan.is_active ? "Public" : "Hidden"} />
                    <span className="text-[10px] font-mono text-slate-400 truncate max-w-[120px]" title={plan.stripe_price_id}>
                      {plan.stripe_price_id}
                    </span>
                    <div className="flex items-center gap-1.5 font-bold">
                      <Link href={`/admin/billing/plans/create?edit=${plan.id}`}
                        className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-blue-50 flex items-center justify-center text-slate-500 hover:text-primary transition-all">
                        <Pencil size={13} />
                      </Link>
                      <button className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-red-50 flex items-center justify-center text-slate-500 hover:text-red-500 transition-all">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stripe info banner */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl px-5 py-4 flex items-start gap-3">
          <Info size={16} className="text-blue-500 mt-0.5 shrink-0" />
          <div>
            <p className="text-xs font-bold text-black mb-0.5">Stripe Integration Status</p>
            <p className="text-[11px] text-primary leading-relaxed">
              Changes made to subscription plans here are automatically synced with your Stripe product.<br />
              New plans will appear on the public pricing page immediately if set to &ldquo;Public&rdquo;.
            </p>
          </div>
        </div>
      </div>
    </BillingLayout>
  );
}
