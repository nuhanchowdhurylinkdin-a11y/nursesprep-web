"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Clock, Wrench, UserPlus, Megaphone, Info, SquareArrowOutUpRight, HandCoins } from "lucide-react";
import SettingsLayout from "@/components/layout/SettingsLayout";
import { CheckToggle } from "@/components/ui/CheckToggle";
import { toast } from "react-hot-toast";
import { 
  useGetAppSettingsQuery, 
  useUpdateTrialMutation, 
  useUpdateCurrencyMutation, 
  useUpdateFeatureTogglesMutation 
} from "@/redux/features/api/admin/adminAppSettingsApi";

const FEATURE_TOGGLES = [
  { key: "maintenance_mode" as const, icon: Wrench, iconBg: "bg-red-50", iconColor: "text-red-500 fill-red-500", label: "Maintenance Mode", desc: "Disable front-end access and login for all non-admin users." },
  { key: "enable_new_registrations" as const, icon: UserPlus, iconBg: "bg-blue-50", iconColor: "text-primary fill-primary", label: "Enable New Registrations", desc: "Allow new nurses to sign up for accounts on the landing page." },
  { key: "global_discount_banner" as const, icon: Megaphone, iconBg: "bg-amber-50", iconColor: "text-amber-500", label: "Global Discount Banner", desc: "Display the current active marketing banner across the top of the platform." },
];

export default function AppSettingsPage() {
  const { data: response, isLoading } = useGetAppSettingsQuery();
  const appSettings = response?.data;

  const [updateTrial, { isLoading: isUpdatingTrial }] = useUpdateTrialMutation();
  const [updateCurrency] = useUpdateCurrencyMutation();
  const [updateFeatureToggles] = useUpdateFeatureTogglesMutation();

  const [trialDays, setTrialDays] = useState("14");

  useEffect(() => {
    if (appSettings) {
      setTrialDays(appSettings.trial_management.trial_length_days.toString());
    }
  }, [appSettings]);

  const handleUpdateTrial = async () => {
    try {
      if (!trialDays || isNaN(Number(trialDays))) {
         toast.error("Please enter a valid number of days.");
         return;
      }
      await updateTrial({ trial_length_days: Number(trialDays) }).unwrap();
      toast.success("Trial settings updated");
    } catch (error) {
      toast.error("Failed to update trial settings");
    }
  };

  const handleUpdateCurrency = async (newCurrency: string) => {
    try {
      await updateCurrency({ default_currency: newCurrency }).unwrap();
      toast.success("Currency updated successfully");
    } catch (error) {
      toast.error("Failed to update currency");
    }
  };

  const handleToggle = async (key: string, value: boolean) => {
    try {
      await updateFeatureToggles({ [key]: value }).unwrap();
      toast.success("Feature toggle updated");
    } catch (error) {
      toast.error("Failed to update toggle");
    }
  };

  if (isLoading) {
    return (
      <SettingsLayout activeNav="App Settings">
         <div className="flex items-center justify-center min-h-[400px]">
           <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
         </div>
      </SettingsLayout>
    );
  }

  return (
    <SettingsLayout activeNav="App Settings">
      <div className="flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800">App Settings</h1>
            <p className="text-sm text-slate-400 mt-0.5">Manage global platform configurations and feature availability.</p>
          </div>
        </div>

        <section>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Global Configurations</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center shrink-0"><Clock size={16} className="text-primary" /></div>
                <div><p className="text-sm md:text-xl font-bold text-slate-800">Trial Management</p>
                <p className="text-xs text-slate-400">Set default user onboarding period</p></div>
              </div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Trial Length (Days)</label>
              <div className="flex items-center gap-2">
                <input type="number" value={trialDays} onChange={(e) => setTrialDays(e.target.value)}
                  className="flex-1 px-3.5 py-2 text-sm font-semibold text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all" />
                <button 
                   onClick={handleUpdateTrial}
                   disabled={isUpdatingTrial}
                   className="text-sm font-semibold cursor-pointer text-slate-700 bg-white border border-slate-200 hover:border-blue-300 hover:text-primary px-4 py-2 rounded-xl transition-all disabled:opacity-50">
                     {isUpdatingTrial ? "Updating..." : "Update"}
                </button>
              </div>
            </div>
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-5 py-4">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0"><HandCoins size={16} className="text-emerald-600" /></div>
                <div><p className="text-sm md:text-xl font-bold text-slate-800">Currency Settings</p>
                <p className="text-xs text-slate-400">Primary billing currency across site</p></div>
              </div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Default Currency</label>
              <div className="relative">
                <select 
                  value={appSettings?.currency_settings.default_currency || "USD - United State Dollar ($)"} 
                  onChange={(e) => handleUpdateCurrency(e.target.value)}
                  className="w-full appearance-none text-sm text-slate-700 border border-slate-200 rounded-xl px-3.5 py-2 pr-9 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all cursor-pointer">
                  <option value="USD - United State Dollar ($)">USD - United State Dollar ($)</option>
                  <option value="EUR - Euro (€)">EUR - Euro (€)</option>
                  <option value="GBP - British Pound (£)">GBP - British Pound (£)</option>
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
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Pricing Plan Snapshot</p>
            <Link href="/admin/billing/plans" className="text-sm flex gap-2 items-center md:text-md font-bold text-primary hover:text-blue-700 transition-colors">Go to Subscription Editor <SquareArrowOutUpRight size={16} /></Link>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-x-auto">
            <div className="min-w-[600px]">
              <div className="grid grid-cols-[2fr_1fr_1.2fr_1fr_1fr] gap-4 px-5 py-3 border-b border-slate-100">
                {["Plan Name","Price","Billing Cycle","Active Users","Status"].map((h) => (
                  <p key={h} className="text-xs md:text-sm font-bold text-black capitalize tracking-wider">{h}</p>
                ))}
              </div>
              <div className="divide-y divide-slate-50">
                {appSettings?.pricing_plan_snapshot?.map((plan) => (
                  <div key={plan.id} className="grid grid-cols-[2fr_1fr_1.2fr_1fr_1fr] gap-4 items-center px-5 py-3.5 hover:bg-slate-50/60 transition-colors">
                    <span className="text-sm font-bold text-slate-800">{plan.plan_name}</span>
                    <span className="text-sm text-slate-800">${plan.price.toFixed(2)}</span>
                    <span className="text-sm text-slate-800 capitalize">{plan.billing_cycle}</span>
                    <span className="text-sm text-slate-800">{plan.active_users}</span>
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full w-fit ${
                      plan.status === 'active' 
                        ? 'text-emerald-600 bg-emerald-50 border border-emerald-100' 
                        : 'text-slate-600 bg-slate-100 border border-slate-200'
                    }`}>
                      {plan.status === 'active' ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                )) || (
                  <div className="px-5 py-6 text-center text-sm text-slate-500">No pricing plans found.</div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section>
          <p className="text-xs font-bold text-gray-600 uppercase tracking-widest mb-4">Feature Toggles</p>
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm divide-y divide-slate-50">
            {FEATURE_TOGGLES.map(({ key, icon: Icon, iconBg, iconColor, label, desc }) => {
              const checked = appSettings?.feature_toggles?.[key] ?? false;
              return (
                <div key={label} className="flex items-center gap-4 px-5 py-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
                    <Icon size={18} className={iconColor} /></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-800">{label}</p>
                    <p className="text-[11px] text-slate-400">{desc}</p>
                  </div>
                  <CheckToggle 
                    checked={checked} 
                    onChange={() => handleToggle(key, !checked)} 
                  />
                </div>
              );
            })}
          </div>
        </section>

        <div className="flex items-start gap-2.5 bg-blue-50 border border-blue-100 rounded-2xl px-5 py-4">
          <Info size={16} className="text-white fill-primary mt-0.5 shrink-0" />
          <p className="text-[11px] text-blue-700 leading-relaxed">
            <strong>Pro Tip:</strong> Enabling Maintenance Mode will immediately disconnect all active WebSocket sessions. Admins will remain connected.
          </p>
        </div>
      </div>
    </SettingsLayout>
  );
}