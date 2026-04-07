import { User } from "@/types/user";
import { Star, RefreshCw, TrendingUp } from "lucide-react";

export default function BillingStats({ user }: { user: User }) {
  const currentSubscription = user.subscriptions?.[0];
  const plan = currentSubscription?.plan;

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    }).format(new Date(dateString));
  };

  const formatYearMonth = (dateString: string) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      year: "numeric",
    }).format(new Date(dateString));
  };

  const STATS = [
    {
      icon: Star,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      label: "Current Plan",
      value: plan?.name || "Free",
      sub: user.license_type?.license_name || "No License",
    },
    {
      icon: RefreshCw,
      iconBg: "bg-amber-50",
      iconColor: "text-amber-500",
      label: "Next Renewal",
      value: currentSubscription?.expiry_date 
        ? formatDate(currentSubscription.expiry_date)
        : "N/A",
      sub: currentSubscription?.is_active ? "Autorenewal active" : "No active subscription",
    },
    {
      icon: TrendingUp,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      label: "Total Spent",
      value: `$${user.subscriptions?.reduce((acc, sub) => acc + parseFloat(sub.amount), 0).toFixed(2) || "0.00"}`,
      sub: `Since ${user.created_at ? formatYearMonth(user.created_at) : "N/A"}`,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {STATS.map(({ icon: Icon, iconBg, iconColor, label, value, sub }) => (
        <div key={label} className="bg-white rounded-2xl border border-slate-100 shadow-sm px-5 py-4">
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${iconBg}`}>
              <Icon size={14} className={iconColor} />
            </div>
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">{label}</p>
          </div>
          <p className="text-xl font-bold text-slate-800 mb-0.5">{value}</p>
          <p className="text-[11px] text-slate-400">{sub}</p>
        </div>
      ))}
    </div>
  );
}
