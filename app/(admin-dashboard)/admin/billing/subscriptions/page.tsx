"use client";

import { useState, useEffect } from "react";
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight, X, Info, Loader2 } from "lucide-react";
import BillingLayout from "@/components/layout/BillingLayout";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { useGetSubscriberManagementQuery } from "@/redux/features/api/admin/adminSubscriptonApi";
import { useDebounce } from "@/hooks/useDebounce";
import { SubscriberListItem } from "@/types/admin/AdminSubscriptionTypes";

// ─── Manual Override Modal ────────────────────────────────────────────────────
function ManualOverrideModal({ subscriber, onClose }: { subscriber: SubscriberListItem; onClose: () => void }) {
  const [plan, setPlan] = useState(subscriber.plan_name);
  const [expiry, setExpiry] = useState(new Date(subscriber.renewal_date).toISOString().split('T')[0]);
  const [reason, setReason] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-800">Manual Subscription Override</h2>
            <p className="text-sm text-slate-400 mt-0.5">Adjust user access outside of automated billing.</p>
          </div>
          <button onClick={onClose} className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-colors">
            <X size={15} />
          </button>
        </div>

        {/* Current status */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
          <p className="text-sm md:text-base font-semibold text-slate-400 uppercase tracking-wider mb-1">Current Status</p>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-bold text-slate-800">{subscriber.user.fullName}</span>
            <span className="text-slate-400">•</span>
            <span className="text-sm text-slate-600">{subscriber.plan_name}</span>
            <StatusBadge status={subscriber.status} />
          </div>
        </div>

        {/* Plan + Expiry */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-1.5">Select New Plan</label>
            <div className="relative">
              <select value={plan} onChange={(e) => setPlan(e.target.value)}
                className="w-full appearance-none text-sm text-slate-700 bg-white border border-slate-200 rounded-xl px-3 py-2.5 pr-8 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all cursor-pointer">
                <option>Basic Monthly</option>
                <option>Premium Annual</option>
                <option>Enterprise Tier</option>
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-600 mb-1.5">New Expiration Date</label>
            <input type="date" value={expiry} onChange={(e) => setExpiry(e.target.value)}
              className="w-full text-sm text-slate-700 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all cursor-pointer" />
          </div>
        </div>

        {/* Reason */}
        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-1.5">Reason for Override</label>
          <textarea value={reason} onChange={(e) => setReason(e.target.value)} rows={3}
            placeholder="e.g., Customer Support Resolution - Complimentary month for technical issues"
            className="w-full text-sm text-slate-700 border border-slate-200 rounded-xl px-3 py-2.5 resize-none focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all" />
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-semibold text-slate-600 mb-1.5 flex items-center gap-1.5">
            <span className="text-base">🔒</span> Confirm with Admin Password
          </label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••"
            className="w-full text-sm text-slate-700 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all" />
        </div>

        {/* Warning */}
        <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-100 rounded-xl px-3.5 py-3">
          <Info size={14} className="text-amber-500 mt-0.5 shrink-0" />
          <p className="text-[11px] text-amber-700 leading-relaxed">
            <strong>Note:</strong> Manual overrides bypass Stripe's automatic billing cycles. The user will not be charged automatically for the duration of this override. Ensure internal records are updated accordingly.
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-1">
          <button onClick={onClose} className="text-sm font-semibold text-slate-500 hover:text-slate-700 px-4 py-2 transition-colors">Cancel</button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors shadow-sm font-bold">
            Apply Override
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function SubscriptionsListPage() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [planType, setPlanType] = useState("");
  const [overrideSub, setOverrideSub] = useState<SubscriberListItem | null>(null);

  const { data: subscriberData, isLoading, isFetching } = useGetSubscriberManagementQuery({
    page,
    limit: 10,
    search: debouncedSearch,
    status,
    plan_type: planType,
  });

  const subscribers = subscriberData?.data?.subscribers || [];
  const pagination = subscriberData?.data?.pagination;
  const summary = subscriberData?.data?.summary;

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, status, planType]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= (pagination?.total_pages || 1)) {
      setPage(newPage);
    }
  };

  return (
    <BillingLayout activeTab="Subscriptions List">
      <div className="flex flex-col gap-5 px-4 py-6 md:px-12 lg:px-28">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Subscription Management</h1>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <p className="text-sm font-semibold text-emerald-600">Stripe Sync: Live</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Search name or email..." value={search} onChange={(e) => setSearch(e.target.value)}
                className="pl-8 pr-3 py-2 text-sm text-slate-700 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-blue-400 transition-all w-56" />
            </div>
            
            <select 
              value={status} 
              onChange={(e) => setStatus(e.target.value)}
              className="px-3 py-2 text-sm font-semibold text-slate-600 bg-white border border-slate-200 rounded-xl hover:border-blue-300 transition-all focus:outline-none cursor-pointer"
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="expired">Expired</option>
              <option value="canceled">Canceled</option>
            </select>

            <select 
              value={planType} 
              onChange={(e) => setPlanType(e.target.value)}
              className="px-3 py-2 text-sm font-semibold text-slate-600 bg-white border border-slate-200 rounded-xl hover:border-blue-300 transition-all focus:outline-none cursor-pointer"
            >
              <option value="">All Plans</option>
              <option value="trial">Trial</option>
              <option value="weekly">Weekly</option>
              <option value="quarterly">Quarterly</option>
              <option value="half_yearly">Semi-Annual</option>
              <option value="annual">Annual</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden min-h-[400px] flex flex-col">
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              <div className="grid grid-cols-[2fr_1fr_1.2fr_1fr_0.8fr] gap-3 px-5 py-3 border-b border-slate-100">
                {["User", "Plan Name", "Status", "Amount", "Renewal Date"].map((h) => (
                  <p key={h} className="text-sm font-bold text-slate-400 uppercase tracking-wider">{h}</p>
                ))}
              </div>
              <div className="divide-y divide-slate-50 flex-1">
                {isLoading || isFetching ? (
                  <div className="flex items-center justify-center py-20">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                  </div>
                ) : subscribers.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                    <Search size={32} className="mb-2 opacity-20" />
                    <p className="text-sm font-medium">No subscribers found matching your filters.</p>
                  </div>
                ) : subscribers.map((sub) => (
                  <div key={sub.id} className="grid grid-cols-[2fr_1fr_1.2fr_1fr_0.8fr] gap-3 items-center px-5 py-4 hover:bg-slate-50/60 transition-colors">
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={sub.user.avatar_url || "https://ui-avatars.com/api/?name=" + sub.user.fullName} alt="" className="w-8 h-8 rounded-full bg-slate-100 object-cover" />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-800 truncate">{sub.user.fullName}</p>
                        <p className="text-xs text-slate-400 truncate">{sub.user.email}</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-slate-600 uppercase">{sub.plan_name}</span>
                    <StatusBadge status={sub.status} />
                    <span className="text-sm font-semibold text-slate-700">${sub.amount}</span>
                    <span className="text-sm text-slate-500">{sub.renewal_date ? new Date(sub.renewal_date).toLocaleDateString() : "—"}</span>
                    {/* <button 
                      onClick={() => setOverrideSub(sub)}
                      className="text-xs font-bold text-primary hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-all"
                    >
                      Manage
                    </button> */}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer / Pagination */}
          {pagination && subscribers.length > 0 && (
            <div className="mt-auto flex items-center justify-between px-5 py-3 border-t border-slate-100 flex-wrap gap-3">
              <p className="text-[11px] text-slate-400">
                Showing <strong className="text-slate-600">{(pagination.page - 1) * pagination.limit + 1}</strong>–
                <strong className="text-slate-600">{Math.min(pagination.page * pagination.limit, pagination.total)}</strong> of 
                <strong className="text-slate-600 ml-1">{pagination.total}</strong> subscribers
              </p>
              <div className="flex items-center gap-1">
                <button 
                  disabled={page === 1}
                  onClick={() => handlePageChange(page - 1)}
                  className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:border-blue-300 disabled:opacity-30 transition-all font-bold"
                >
                  <ChevronLeft size={13} strokeWidth={3} />
                </button>
                
                {Array.from({ length: Math.min(pagination.total_pages, 5) }, (_, i) => {
                  const p = i + 1;
                  return (
                    <button 
                      key={p} 
                      onClick={() => handlePageChange(p)}
                      className={`w-7 h-7 rounded-lg text-sm font-bold transition-all
                        ${page === p ? "bg-blue-600 text-white shadow-sm" : "border border-slate-200 text-slate-600 hover:border-blue-300"}`}
                    >
                      {p}
                    </button>
                  );
                })}
                
                {pagination.total_pages > 5 && <span className="text-slate-300 px-1">...</span>}
                
                <button 
                  disabled={page === pagination.total_pages}
                  onClick={() => handlePageChange(page + 1)}
                  className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:border-blue-300 disabled:opacity-30 transition-all font-bold"
                >
                  <ChevronRight size={13} strokeWidth={3} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
            <p className="text-sm md:text-base font-semibold text-slate-400 uppercase tracking-wider mb-1">Active MRR</p>
            <p className="text-lg md:text-2xl font-bold text-slate-800 tracking-tight">
              {summary ? `$${summary.active_mrr.toLocaleString()}` : "$0"}
            </p>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
            <p className="text-sm md:text-base font-semibold text-slate-400 uppercase tracking-wider mb-1">Growth</p>
            <p className={`text-lg md:text-2xl font-bold tracking-tight ${summary && summary.growth >= 0 ? "text-emerald-500" : "text-red-500"}`}>
              {summary ? (summary.growth >= 0 ? "+" : "") + summary.growth + "%" : "0%"}
            </p>
          </div>
        </div>
      </div>

      {/* Manual Override Modal */}
      {overrideSub && <ManualOverrideModal subscriber={overrideSub} onClose={() => setOverrideSub(null)} />}
    </BillingLayout>
  );
}
