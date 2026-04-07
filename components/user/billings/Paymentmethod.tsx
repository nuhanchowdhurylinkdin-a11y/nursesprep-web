import { CreditCard } from "lucide-react";

export default function PaymentMethod() {
  return (
    <section>
      <div className="flex items-center gap-2 mb-3">
        <CreditCard size={16} className="text-slate-500" />
        <h2 className="text-sm font-bold text-slate-800">Payment Method</h2>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-5 py-4 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          {/* Card Brand Icon */}
          <div className="w-12 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
            <span className="text-[10px] font-bold text-slate-600 tracking-tight">STRIPE</span>
          </div>
        </div>
      </div>
    </section>
  );
}