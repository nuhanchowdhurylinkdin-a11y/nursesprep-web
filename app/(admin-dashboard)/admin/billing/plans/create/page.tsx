"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronRight, CreditCard, ShieldCheck, Megaphone, Save, Loader2 } from "lucide-react";
import { 
  useCreatePlanMutation, 
  useUpdatePlanMutation,
  useGetActivePlansQuery 
} from "@/redux/features/api/admin/adminSubscriptonApi";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";

function SectionCard({ icon: Icon, title, children }: {
  icon: React.ElementType; title: string; children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-6 py-5">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center">
          <Icon size={15} className="text-primary" />
        </div>
        <h2 className="text-sm font-bold text-slate-800">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function FeatureCheck({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <div onClick={onChange}
        className={`w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 transition-all
          ${checked ? "bg-blue-600 border-blue-600" : "border-slate-300 bg-white hover:border-blue-400"}`}>
        {checked && (
          <svg width="8" height="7" viewBox="0 0 8 7" fill="none">
            <path d="M1 3.5l2.5 2.5 3.5-5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      <span className="text-xs text-slate-700">{label}</span>
    </label>
  );
}

const FEATURES = [
  "Unlimited Practice Questions",
  "Mock Exams Simulator",
  "Full Study Library Access",
  "Performance Analytics"
];

const PLAN_TYPES = [
  { id: "free", label: "Free" },
  { id: "trial", label: "Trial" },
  { id: "weekly", label: "Weekly" },
  { id: "quarterly", label: "Quarterly" },
  { id: "half_yearly", label: "6 Months" },
  { id: "annual", label: "Annual" },
  { id: "lifetime", label: "Lifetime" },
];

export default function CreateSubscriptionPlanPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit");
  
  const [createPlan, { isLoading: isCreating }] = useCreatePlanMutation();
  const [updatePlan, { isLoading: isUpdating }] = useUpdatePlanMutation();
  const { data: plansRes } = useGetActivePlansQuery(undefined, { skip: !editId });

  const [planName, setPlanName] = useState("");
  const [planType, setPlanType] = useState("annual");
  const [durationDays, setDurationDays] = useState("365");
  const [amount, setAmount] = useState("99.00");
  const [features, setFeatures] = useState([true, true, false, false]);
  const [description, setDescription] = useState("");
  const [discountBadge, setDiscountBadge] = useState("");
  const [isActive, setIsActive] = useState(true);

  // Sync state if in edit mode
  useEffect(() => {
    if (editId && plansRes?.data) {
      const plan = plansRes.data.find(p => p.id === editId);
      if (plan) {
        setPlanName(plan.name);
        setPlanType(plan.plan_type);
        setDurationDays(plan.duration_days.toString());
        setAmount(plan.price.toString());
        setFeatures([
          plan.unlimited_practice_questions,
          plan.mock_exams_simulator,
          plan.full_study_library_access,
          plan.performance_analytics
        ]);
        setDescription(plan.description);
        setDiscountBadge(plan.discount_badge_text);
        setIsActive(plan.is_active);
      }
    }
  }, [editId, plansRes]);

  const isSaving = isCreating || isUpdating;

  function toggleFeature(i: number) {
    setFeatures((prev) => prev.map((f, idx) => (idx === i ? !f : f)));
  }

  const handleSave = async () => {
    if (!planName || !amount) {
      toast.error("Please fill in all required fields.");
      return;
    }

    try {
      const payload: any = {
        name: planName,
        price: parseFloat(amount),
        plan_type: planType,
        duration_days: parseInt(durationDays),
        unlimited_practice_questions: features[0],
        mock_exams_simulator: features[1],
        full_study_library_access: features[2],
        performance_analytics: features[3],
        description,
        discount_badge_text: discountBadge,
        is_active: isActive,
      };

      // Only include stripe_price_id on create if needed, 
      // but based on your error, the update endpoint forbids it.
      if (!editId) {
        payload.stripe_price_id = "stripePriceId"; // Or whatever logic for new plans
      }

      if (editId) {
        await updatePlan({ id: editId, body: payload }).unwrap();
        toast.success("Plan updated successfully!");
      } else {
        await createPlan(payload).unwrap();
        toast.success("Plan created successfully!");
      }
      router.push("/admin/billing/plans");
    } catch (error: any) {
      toast.error(error?.data?.message || `Failed to ${editId ? 'update' : 'create'} subscription plan.`);
    }
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-5 py-10 px-4 md:px-0">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-slate-400">
        <Link href="/admin/billing/plans" className="hover:text-primary transition-colors">Subscriptions</Link>
        <ChevronRight size={11} />
        <span className="text-slate-600 font-medium">{editId ? 'Edit' : 'Create'} Plan</span>
      </nav>

      <h1 className="text-2xl font-bold text-slate-800 -mt-1">
        {editId ? 'Edit' : 'Create New'} Subscription Plan
      </h1>

      {/* ── Plan Details ── */}
      <SectionCard icon={CreditCard} title="Plan Details">
        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1.5">Plan Name</label>
            <input type="text" value={planName} onChange={(e) => setPlanName(e.target.value)}
              placeholder="e.g., Premium RN Access"
              className="w-full px-3.5 py-2.5 text-sm text-slate-700 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Plan Type</label>
              <div className="relative">
                <select value={planType} onChange={(e) => setPlanType(e.target.value)}
                  className="w-full appearance-none text-sm text-slate-700 border border-slate-200 rounded-xl px-3.5 py-2.5 pr-9 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all cursor-pointer">
                  {PLAN_TYPES.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                </select>
                <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Duration (Days)</label>
              <input type="number" value={durationDays} onChange={(e) => setDurationDays(e.target.value)}
                placeholder="e.g., 365"
                className="w-full px-3.5 py-2.5 text-sm text-slate-700 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">Amount (USD)</label>
              <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full px-3.5 py-2.5 text-sm text-slate-700 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all" />
            </div>
            <div className="flex items-center gap-3 pt-6">
               <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={isActive} onChange={() => setIsActive(!isActive)} className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                <span className="ms-3 text-xs font-semibold text-slate-500">Plan is Active</span>
              </label>
            </div>
          </div>
        </div>
      </SectionCard>

      {/* ── Features & Access ── */}
      <SectionCard icon={ShieldCheck} title="Features & Access">
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-xs font-semibold text-slate-500 mb-3">Included Features</p>
            <div className="grid grid-cols-2 gap-y-3 gap-x-4">
              {FEATURES.map((label, i) => (
                <FeatureCheck key={label} label={label} checked={features[i]} onChange={() => toggleFeature(i)} />
              ))}
            </div>
          </div>
        </div>
      </SectionCard>

      {/* ── Marketing Section ── */}
      <SectionCard icon={Megaphone} title="Marketing Section">
        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1.5">Plan Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3}
              placeholder="Detailed description of what the plan offers..."
              className="w-full px-3.5 py-2.5 text-sm text-slate-700 border border-slate-200 rounded-xl resize-none focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1.5">Discount Badge Text</label>
            <input type="text" value={discountBadge} onChange={(e) => setDiscountBadge(e.target.value)}
              placeholder="e.g., Save 20% or Best Value"
              className="w-full px-3.5 py-2.5 text-sm text-slate-700 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all" />
          </div>
        </div>
      </SectionCard>

      {/* Action bar */}
      <div className="flex items-center justify-end gap-3 pt-1">
        <Link href="/admin/billing/plans" className="text-sm font-semibold text-slate-500 hover:text-slate-700 px-4 py-2.5 transition-colors font-bold">
          Discard Changes
        </Link>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className={`flex items-center gap-2 text-sm font-semibold px-6 py-2.5 rounded-xl transition-all shadow-sm font-bold
            ${isSaving ? "bg-slate-100 text-slate-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"}`}>
          {isSaving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
          {isSaving ? (editId ? "Updating..." : "Creating...") : (editId ? "Update Plan" : "Create Plan")}
        </button>
      </div>

      {/* Footer */}
      <p className="text-center text-[11px] text-slate-300 pt-2 border-t border-slate-100">
        © 2024 NursePrep Pro. All administrative actions are logged.
      </p>
    </div>
  );
}

