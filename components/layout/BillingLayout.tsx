import Link from "next/link";
import type { ReactNode } from "react";

const TABS = [
  { label: "Revenue Overview", href: "/admin/billing" },
  { label: "Subscriptions List", href: "/admin/billing/subscriptions" },
  { label: "Subscription Plans", href: "/admin/billing/plans" },
  { label: "Billing Issues & Refunds", href: "/admin/billing/issues" },
];

export default function BillingLayout({
  children,
  activeTab,
}: {
  children: ReactNode;
  activeTab: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      {/* Tab nav */}
      <nav className="flex items-center gap-0 border-slate-200 pt-1  bg-white overflow-scroll pb-2">
        {TABS.map((tab) => {
          const active = tab.label === activeTab;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`px-4  text-sm md:text-base font-semibold transition-all whitespace-nowrap
                ${active
                  ? "text-primary font-extrabold"
                  : "text-slate-500 hover:text-slate-700"}`}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>

      <div className="bg-slate-50"> {children}</div>
    </div>
  );
}