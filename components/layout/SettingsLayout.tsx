import Link from "next/link";
import type { ReactNode } from "react";
import { Settings2, Mail, Scale, Settings } from "lucide-react";

const NAV = [
  { label: "App Settings", href: "/admin/settings", icon: Settings },
  { label: "Email Templates", href: "/admin/settings/email-templates", icon: Mail },
  { label: "Legal & Privacy", href: "/admin/settings/legal", icon: Scale },
];

export default function SettingsLayout({
  children,
  activeNav,
}: {
  children: ReactNode;
  activeNav: string;
}) {
  return (
    <div className="flex flex-col md:flex-row gap-0 min-h-full -mx-4 md:-mx-6 lg:-mx-8 -my-6">
      {/* Sidebar (Desktop) / Top Nav (Mobile) */}
      <aside className="w-full md:w-60 shrink-0 border-b md:border-b-0 md:border-r border-slate-100 bg-white px-4 md:px-3 py-3 md:py-5 flex flex-col gap-3 md:gap-5">
        <p className="hidden md:block text-xs font-bold text-slate-400 uppercase tracking-widest px-2">Settings Categories</p>
        
        {/* Navigation Links */}
        <nav className="flex md:flex-col gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
          {NAV.map(({ label, href, icon: Icon }) => {
            const active = label === activeNav;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2.5 px-4 md:px-3 py-2.5 rounded-xl text-sm md:text-sm transition-all whitespace-nowrap
                  ${active
                    ? "bg-[#0F49BD1A] text-primary font-bold"
                    : "text-slate-500 bg-slate-50 md:bg-transparent hover:bg-slate-100 hover:text-slate-700"}`}
              >
             <Icon
                 className={`md:w-6 md:h-6 ${
                    active
                    ? "text-primary  stroke-primary"
                    : "text-slate-400"
                }`}
                />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* System version */}
        <div className="hidden md:block mt-auto bg-white border border-slate-100 rounded-xl px-3 py-3 shadow-sm">
          <p className="text-[10px] text-slate-400 font-medium mb-0.5">System Version</p>
          <p className="text-xs font-bold text-slate-800">v4.12.0-stable</p>
          <button className="mt-2 w-full text-[10px] font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 border border-slate-200 py-1.5 rounded-lg transition-colors">
            Check Updates
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0 px-4 md:px-8 py-6">
        {children}
      </div>
    </div>
  );
}