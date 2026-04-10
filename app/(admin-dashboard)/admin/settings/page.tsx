"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, DollarSign, Wrench, UserPlus, Megaphone, Info } from "lucide-react";
import SettingsLayout from "@/components/layout/SettingsLayout";

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button onClick={onChange} className={`relative w-12 h-6 rounded-full transition-colors shrink-0 ${checked ? "bg-blue-600" : "bg-slate-200"}`}>
      <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-6" : "translate-x-0"}`} />
    </button>
  );
}

const PRICING_PLANS = [
  { name: "Student Basic", price: "$19.99", cycle: "Monthly", users: "1,240" },
  { name: "Pro Nurse", price: "$49.99", cycle: "Monthly", users: "856" },
  { name: "Institution Annual", price: "$499.00", cycle: "Annual", users: "42" },
];

const FEATURE_TOGGLES = [
  { icon: Wrench, iconBg: "bg-red-50", iconColor: "text-red-500", label: "Maintenance Mode", desc: "Disable front-end access and login for all non-admin users.", defaultOn: false },
  { icon: UserPlus, iconBg: "bg-blue-50", iconColor: "text-blue-600", label: "Enable New Registrations", desc: "Allow new nurses to sign up for accounts on the landing page.", defaultOn: true },
  { icon: Megaphone, iconBg: "bg-amber-50", iconColor: "text-amber-500", label: "Global Discount Banner", desc: "Display the current active marketing banner across the top of the platform.", defaultOn: true },
];

export default function AppSettingsPage() {
  const [trialDays, setTrialDays] = useState("14");
  const [currency, setCurrency] = useState("USD - United State Dollar ($)");
  const [toggles, setToggles] = useState(FEATURE_TOGGLES.map((f) => f.defaultOn));
  const [saved, setSaved] = useState(false);

  return (
    <SettingsLayout activeNav="App Settings">
      <div className="flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">App Settings</h1>
            <p className="text-sm text-slate-400 mt-0.5">Manage global platform configurations and feature availability.</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button className="text-sm font-semibold text-slate-600 bg-white border border-slate-200 px-4 py-2 rounded-xl transition-all hover:border-slate-300">Discard Changes</button>
            <button onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2500); }}
              className={`text-sm font-semibold px-4 py-2 rounded-xl transition-all shadow-sm ${saved ? "bg-emerald-600 text-white" : "bg-blue-600 hover:bg-blue-700 text-white"}`}>
              {saved ? "Saved!" : "Save Changes"}
            </button>
          </div>
        </div>

        <section>
          <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-4">Global Configurations</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center shrink-0"><Clock size={16} className="text-blue-600" /></div>
                <div><p className="text-sm font-bold text-slate-800">Trial Management</p><p className="text-[10px] text-slate-400">Set default user onboarding period</p></div>
              </div>
              <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Trial Length (Days)</label>
              <div className="flex items-center gap-2">
                <input type="number" value={trialDays} onChange={(e) => setTrialDays(e.target.value)}
                  className="flex-1 px-3.5 py-2 text-sm font-semibold text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all" />
                <button className="text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:border-blue-300 hover:text-blue-600 px-4 py-2 rounded-xl transition-all">Update</button>
              </div>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0"><DollarSign size={16} className="text-emerald-600" /></div>
                <div><p className="text-sm font-bold text-slate-800">Currency Settings</p><p className="text-[10px] text-slate-400">Primary billing currency across site</p></div>
              </div>
              <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Default Currency</label>
              <div className="relative">
                <select value={currency} onChange={(e) => setCurrency(e.target.value)}
                  className="w-full appearance-none text-sm text-slate-700 border border-slate-200 rounded-xl px-3.5 py-2 pr-9 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all cursor-pointer">
                  <option>USD - United State Dollar ($)</option><option>EUR - Euro (€)</option><option>GBP - British Pound (£)</option>
                </select>
                <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">Pricing Plan Snapshot</p>
            <Link href="/admin/billing/plans" className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors">Go to Subscription Editor ↗</Link>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-x-auto">
            <div className="min-w-[600px]">
              <div className="grid grid-cols-[2fr_1fr_1.2fr_1fr_1fr] gap-4 px-5 py-3 border-b border-slate-100">
                {["Plan Name","Price","Billing Cycle","Active Users","Status"].map((h) => (
                  <p key={h} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{h}</p>
                ))}
              </div>
              <div className="divide-y divide-slate-50">
                {PRICING_PLANS.map((plan) => (
                  <div key={plan.name} className="grid grid-cols-[2fr_1fr_1.2fr_1fr_1fr] gap-4 items-center px-5 py-3.5 hover:bg-slate-50/60 transition-colors">
                    <span className="text-sm font-bold text-slate-800">{plan.name}</span>
                    <span className="text-sm text-slate-600">{plan.price}</span>
                    <span className="text-sm text-slate-600">{plan.cycle}</span>
                    <span className="text-sm text-slate-600">{plan.users}</span>
                    <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full w-fit">Active</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section>
          <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-4">Feature Toggles</p>
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm divide-y divide-slate-50">
            {FEATURE_TOGGLES.map(({ icon: Icon, iconBg, iconColor, label, desc }, i) => (
              <div key={label} className="flex items-center gap-4 px-5 py-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}><Icon size={18} className={iconColor} /></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800">{label}</p>
                  <p className="text-[11px] text-slate-400">{desc}</p>
                </div>
                <Toggle checked={toggles[i]} onChange={() => setToggles((prev) => prev.map((v, idx) => idx === i ? !v : v))} />
              </div>
            ))}
          </div>
        </section>

        <div className="flex items-start gap-2.5 bg-blue-50 border border-blue-100 rounded-2xl px-5 py-4">
          <Info size={15} className="text-blue-500 mt-0.5 shrink-0" />
          <p className="text-[11px] text-blue-700 leading-relaxed">
            <strong>Pro Tip:</strong> Enabling Maintenance Mode will immediately disconnect all active WebSocket sessions. Admins will remain connected.
          </p>
        </div>
      </div>
    </SettingsLayout>
  );
}