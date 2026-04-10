"use client";

import { useState } from "react";
import { AlertCircle, RefreshCw, MoreVertical, X, Info } from "lucide-react";
import { FAILED_PAYMENTS, REFUND_REQUESTS, WEBHOOK_LOGS } from "@/lib/billingData";
import BillingLayout from "@/components/layout/BillingLayout";

// ─── Process Refund Modal (Image 6) ──────────────────────────────────────────
function ProcessRefundModal({ onClose }: { onClose: () => void }) {
  const [transaction, setTransaction] = useState("");
  const [amount, setAmount] = useState("0.00");
  const [fullRefund, setFullRefund] = useState(false);
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
              <RefreshCw size={16} className="text-primary" />
            </div>
            <h2 className="text-base font-bold text-slate-800">Process Refund</h2>
          </div>
          <button onClick={onClose} className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-colors">
            <X size={15} />
          </button>
        </div>

        {/* Transaction */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">Select Transaction</label>
          <div className="relative">
            <select value={transaction} onChange={(e) => setTransaction(e.target.value)}
              className="w-full appearance-none text-sm text-slate-500 bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 pr-9 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all cursor-pointer">
              <option value="">Select a Transaction</option>
              <option>#TXN-9921 – Dr. Lisa Wu – $299.00</option>
              <option>#TXN-9845 – Kevin Smith – $49.00</option>
            </select>
            <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2">
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          </div>
        </div>

        {/* Amount */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-slate-600">Refund Amount</label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input type="checkbox" checked={fullRefund} onChange={(e) => setFullRefund(e.target.checked)}
                className="w-3.5 h-3.5 accent-blue-600" />
              <span className="text-[11px] text-slate-500 font-medium">Full Refund</span>
            </label>
          </div>
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)}
            className="w-full text-sm text-slate-700 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all" />
        </div>

        {/* Reason */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">Refund Reason</label>
          <div className="relative">
            <select value={reason} onChange={(e) => setReason(e.target.value)}
              className="w-full appearance-none text-sm text-slate-500 bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 pr-9 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all cursor-pointer">
              <option value="">Select a Reason</option>
              <option>Duplicate purchase</option>
              <option>Subscription cancelled late</option>
              <option>Technical issues</option>
              <option>Customer request</option>
            </select>
            <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2">
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          </div>
        </div>

        {/* Note */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">Internal Note</label>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3}
            placeholder="Provide context for other administrators..."
            className="w-full text-sm text-slate-700 border border-slate-200 rounded-xl px-3.5 py-2.5 resize-none focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all" />
        </div>

        {/* Warning */}
        <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-100 rounded-xl px-3.5 py-3">
          <Info size={14} className="text-amber-500 mt-0.5 shrink-0" />
          <p className="text-[11px] text-amber-700 leading-relaxed">
            Refunds can take 5-10 days to appear on the customer's bank statement. This action cannot be undone.
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-1">
          <button onClick={onClose} className="text-sm font-semibold text-slate-500 hover:text-slate-700 px-4 py-2 transition-colors">Cancel</button>
          <button className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors shadow-sm">Issue Refund</button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function BillingIssuesPage() {
  const [refundModal, setRefundModal] = useState(false);

  return (
    <BillingLayout activeTab="Billing Issues & Refunds">
      <div className="flex flex-col gap-5 px-4 py-6 md:px-12 lg:px-28">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Billing Issues</h1>
            <p className="text-sm text-slate-400 mt-0.5">Resolve payment failures and manage refund requests for NursePrep Pro.</p>
          </div>
          <button className="text-xs font-semibold text-slate-600 bg-white border border-slate-200 px-3.5 py-2 rounded-xl hover:border-blue-300 transition-all">
            Active Issues
          </button>
        </div>

        {/* Failed Payments */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center">
                <AlertCircle size={14} className="text-red-500" />
              </div>
              <h2 className="text-sm font-bold text-slate-800">Failed Payments</h2>
            </div>
            <span className="text-[11px] font-bold text-red-600 bg-red-50 border border-red-100 px-3 py-1 rounded-full">12 Actions Required</span>
          </div>
         <div className="overflow-x-scroll">
          <div className="min-w-3xl">
             <div className="grid grid-cols-[2fr_1.5fr_1.5fr_1fr_1fr] gap-3 px-5 py-2.5 border-b border-slate-50">
            {["User / Subscription", "Error Type", "Attempt Date", "Amount", "Attempts"].map((h) => (
              <p key={h} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</p>
            ))}
          </div>
          <div className="divide-y divide-slate-50">
            {FAILED_PAYMENTS.map((fp) => (
              <div key={fp.id} className="grid grid-cols-[2fr_1.5fr_1.5fr_1fr_1fr] gap-3 items-center px-5 py-4 hover:bg-slate-50/60 transition-colors">
                <div className="min-w-0">
                  <p className="text-xs md:text-sm font-bold text-slate-800 truncate">{fp.name}</p>
                  <p className="text-xs md:text-sm text-slate-400 truncate">{fp.email}</p>
                </div>
                <span className={`text-xs md:text-sm font-semibold ${fp.errorColor}`}>{fp.errorType}</span>
                <span className="text-xs md:text-sm text-slate-500">{fp.attemptDate}</span>
                <span className="text-xs md:text-sm font-semibold text-slate-700">{fp.amount}</span>
                <span className="text-xs md:te text-slate-500">{fp.attempts}</span>
                {/* {fp.action === "retry" ? (
                  <button className="text-[11px] font-bold text-white bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-lg transition-colors shadow-sm">Retry Payment</button>
                ) : (
                  <button className="text-[11px] font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors">Contact User</button>
                )} */}
              </div>
            ))}
          </div>
          </div>
         </div>
        </div>

      
      </div>

      {refundModal && <ProcessRefundModal onClose={() => setRefundModal(false)} />}
    </BillingLayout>
  );
}