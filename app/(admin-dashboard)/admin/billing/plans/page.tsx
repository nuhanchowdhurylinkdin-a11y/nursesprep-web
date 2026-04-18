"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, Info, Loader2, CreditCard, RotateCcw, Archive } from "lucide-react";
import BillingLayout from "@/components/layout/BillingLayout";
import { 
  useGetActivePlansQuery, 
  useGetArchivedPlansQuery,
  useArchivePlanMutation,
  useRestorePlanMutation
} from "@/redux/features/api/admin/adminSubscriptonApi";
import toast from "react-hot-toast";

function VisibilityBadge({ v }: { v: "Public" | "Hidden" | "Archived" }) {
  const styles = {
    Public: "bg-emerald-50 text-emerald-600 border-emerald-100",
    Hidden: "bg-slate-100 text-slate-500 border-slate-200",
    Archived: "bg-amber-50 text-amber-600 border-amber-100"
  };
  
  return (
    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border w-fit ${styles[v]}`}>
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
  const [view, setView] = useState<"active" | "archived">("active");
  
  const { data: activePlansRes, isLoading: isLoadingActive, isError: isErrorActive } = useGetActivePlansQuery(undefined, {
    skip: view !== "active"
  });
  const { data: archivedPlansRes, isLoading: isLoadingArchived, isError: isErrorArchived } = useGetArchivedPlansQuery(undefined, {
    skip: view !== "archived"
  });
  
  const [archivePlan, { isLoading: isArchiving }] = useArchivePlanMutation();
  const [restorePlan, { isLoading: isRestoring }] = useRestorePlanMutation();

  const plans = view === "active" ? (activePlansRes?.data || []) : (archivedPlansRes?.data || []);
  const isLoading = view === "active" ? isLoadingActive : isLoadingArchived;
  const isError = view === "active" ? isErrorActive : isErrorArchived;

  const handleArchive = async (id: string) => {
    toast((t) => (
      <div className="flex flex-col gap-3 p-1">
        <p className="text-xs font-bold text-slate-800 leading-relaxed">
          Are you sure you want to archive this plan? <br/>
          <span className="text-slate-500 font-medium italic">Users will no longer be able to subscribe to it.</span>
        </p>
        <div className="flex items-center justify-end gap-2">
           <button 
             onClick={() => toast.dismiss(t.id)}
             className="px-3 py-1.5 text-[10px] font-bold text-slate-400 hover:text-slate-600 transition-colors"
           >
             Cancel
           </button>
           <button 
             onClick={async () => {
               toast.dismiss(t.id);
               try {
                 await archivePlan(id).unwrap();
                 toast.success("Plan archived successfully");
               } catch (err: any) {
                 toast.error(err?.data?.message || "Failed to archive plan");
               }
             }}
             className="px-4 py-1.5 text-[10px] font-bold bg-amber-500 hover:bg-amber-600 text-white rounded-lg shadow-sm transition-colors"
           >
             Yes, Archive
           </button>
        </div>
      </div>
    ), { duration: 6000, position: "top-center", style: { minWidth: '320px' } });
  };

  const handleRestore = async (id: string) => {
    try {
      await restorePlan(id).unwrap();
      toast.success("Plan restored successfully");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to restore plan");
    }
  };

  return (
    <BillingLayout activeTab="Subscription Plans">
      <div className="flex flex-col gap-5 px-4 py-6 md:px-12 lg:px-28">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Subscription Plans</h1>
            <p className="text-sm text-slate-400 mt-0.5">Manage and configure available billing options for users.</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/admin/billing/plans/create"
              className="flex items-center cursor-pointer gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors shadow-sm">
              <Plus size={14} /> Create New Plan
            </Link>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl w-fit">
          <button 
            onClick={() => setView("active")}
            className={`px-4 py-1.5 text-xs cursor-pointer font-bold rounded-lg transition-all ${view === "active" ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
          >
            Active ({activePlansRes?.data?.length || 0})
          </button>
          <button 
            onClick={() => setView("archived")}
            className={`px-4 py-1.5 text-xs font-bold cursor-pointer rounded-lg transition-all ${view === "archived" ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
          >
            Archived ({archivedPlansRes?.data?.length || 0})
          </button>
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
                    Failed to load {view} plans.
                  </div>
                )}

                {!isLoading && plans.length === 0 && !isError && (
                  <div className="flex items-center justify-center py-10 text-slate-400 text-xs font-semibold">
                    No {view} plans found.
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
                    <VisibilityBadge v={view === "archived" ? "Archived" : (plan.is_active ? "Public" : "Hidden")} />
                    <span className="text-[10px] font-mono text-slate-400 truncate max-w-[120px]" title={plan.stripe_price_id}>
                      {plan.stripe_price_id}
                    </span>
                    <div className="flex items-center gap-1.5 font-bold">
                      {view === "active" ? (
                        <>
                          <Link href={`/admin/billing/plans/create?edit=${plan.id}`}
                            className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-blue-50 flex items-center justify-center text-slate-500 hover:text-primary transition-all">
                            <Pencil size={13} />
                          </Link>
                          <button 
                            onClick={() => handleArchive(plan.id)}
                            disabled={isArchiving}
                            className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-amber-50 flex items-center justify-center text-slate-500 hover:text-amber-600 transition-all disabled:opacity-50">
                            <Archive size={13} />
                          </button>
                        </>
                      ) : (
                        <button 
                          onClick={() => handleRestore(plan.id)}
                          disabled={isRestoring}
                          className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-emerald-50 flex items-center justify-center text-slate-500 hover:text-emerald-600 transition-all disabled:opacity-50">
                          <RotateCcw size={13} />
                        </button>
                      )}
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
            <p className="text-xs font-bold text-black mb-0.5">Billing Management Status</p>
            <p className="text-[11px] text-primary leading-relaxed">
              Active plans are visible to users. Archived plans are hidden and can be restored or will be permanently deleted based on active user count.<br />
              Changes are automatically synced with your Stripe product.
            </p>
          </div>
        </div>
      </div>
    </BillingLayout>
  );
}

