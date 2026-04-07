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
            <span className="text-[10px] font-bold text-slate-600 tracking-tight">VISA</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">Visa ending in 4242</p>
            <p className="text-[11px] text-slate-400">Expires 12/26 · Secondary card: None</p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button className="text-xs font-semibold text-slate-600 hover:text-red-500 bg-white border border-slate-200 hover:border-red-200 px-3.5 py-1.5 rounded-xl transition-all">
            Remove
          </button>
          <button className="text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 px-3.5 py-1.5 rounded-xl transition-colors">
            Edit Card
          </button>
        </div>
      </div>
    </section>
  );
}