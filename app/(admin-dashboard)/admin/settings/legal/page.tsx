"use client";

import { useState } from "react";
import { RefreshCw, Globe, Server, Database, Webhook, Bold, Italic, Link2, Code, Eye } from "lucide-react";
import SettingsLayout from "@/components/layout/SettingsLayout";

// ─── System health cards ──────────────────────────────────────────────────────
const HEALTH_ITEMS = [
  { icon: Globe, label: "Web Application", metric: "99.98%", metricSub: "Uptime", status: "Operational", statusColor: "text-emerald-600 bg-emerald-50 border-emerald-100", barColor: "bg-emerald-500", barW: "w-full" },
  { icon: Server, label: "Core API Cluster", metric: "42ms", metricSub: "Latency", status: "Operational", statusColor: "text-emerald-600 bg-emerald-50 border-emerald-100", barColor: "bg-emerald-500", barW: "w-4/5" },
  { icon: Database, label: "Main Database", metric: "12.4k", metricSub: "Req/s", status: "Connected", statusColor: "text-blue-600 bg-blue-50 border-blue-100", barColor: "bg-blue-500", barW: "w-3/4" },
  { icon: Webhook, label: "Stripe Webhooks", metric: "Active", metricSub: "Live Sync", status: "Processing", statusColor: "text-amber-600 bg-amber-50 border-amber-100", barColor: "bg-amber-400", barW: "w-2/3" },
];

// ─── Webhook console logs ─────────────────────────────────────────────────────
const CONSOLE_LOGS = [
  { time: "10:14:22", level: "INFO", levelColor: "text-blue-400", msg: "API Handshake Successful (cluster_01:region_us_east)" },
  { time: "10:15:01", level: "INFO", levelColor: "text-blue-400", msg: "Database backup initiated - Daily Full Snapshot (ID: BK-20231024-X1)" },
  { time: "10:15:45", level: "WARN", levelColor: "text-amber-400", msg: "Late response from Stripe API (Hook_ID: evt_J93js-92) - Retrying connection..." },
  { time: "10:15:48", level: "SUCCE", levelColor: "text-emerald-400", msg: "Stripe Webhook received and processed successfully." },
  { time: "10:18:12", level: "INFO", levelColor: "text-blue-400", msg: "User #88283 initiated 'NCLEX Mock Exam' (Node: Exam_Engine_B)" },
  { time: "10:20:05", level: "INFO", levelColor: "text-blue-400", msg: "Platform state sync performed with Cloudflare Workers." },
  { time: "10:22:30", level: "READY", levelColor: "text-emerald-300", msg: "System healthy. Monitoring 4 active endpoints." },
  { time: "10:20:10", level: "USER", levelColor: "text-purple-400", msg: "Admin Dr. Susan Drew approved Legal Editor" },
];

const TERMS_OF_SERVICE = `# Terms of Service for NursePrep Pro

## 1. Acceptance of Terms
By accessing the NursePrep Pro Medical SaaS platform, you agree to be bound by these Terms of Service and all applicable laws and regulations.

## 2. Professional Disclaimer
The content provided on NursePrep Pro is for educational and study preparation purposes only. It does not constitute medical advice or certification to practice. Users must verify all clinical data with official medical textbooks and institutional protocols.

## 3. Account Security
You are responsible for maintaining the confidentiality of your account credentials. Any suspicious activity must be reported to support@nursepreppro.com immediately.

## 4. Subscription and Payments
Access to premium prep materials requires an active subscription. Payments are processed securely via Stripe. All fees are non-refundable once the study materials have been accessed.`;

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function LegalPrivacyPage() {
  const [activeDoc, setActiveDoc] = useState<"Terms of Service" | "Privacy Policy">("Terms of Service");
  const [content, setContent] = useState(TERMS_OF_SERVICE);
  const [saved, setSaved] = useState(false);

  return (
    <SettingsLayout activeNav="Legal & Privacy">
      <div className="flex flex-col gap-5 w-full">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-400">
          <span className="hover:text-blue-600 cursor-pointer transition-colors">Settings</span>
          <span>›</span>
          <span className="text-slate-600 font-semibold">Platform Status &amp; Legal</span>
        </nav>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Platform Status &amp; Legal</h1>
            <p className="text-sm text-slate-400 mt-0.5">Monitor real-time infrastructure health and manage legal compliance documents.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-[10px] text-slate-400">Last sync:</p>
              <p className="text-[11px] font-semibold text-slate-600">Oct 24, 2023 – 10:20:15 AM</p>
            </div>
            <button className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 px-3.5 py-2 rounded-xl hover:border-blue-300 transition-all shadow-sm">
              <RefreshCw size={13} /> Refresh All
            </button>
          </div>
        </div>

        {/* Live System Health */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <h2 className="text-sm font-bold text-slate-800">Live System Health</h2>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {HEALTH_ITEMS.map(({ icon: Icon, label, metric, metricSub, status, statusColor, barColor, barW }) => (
              <div key={label} className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center">
                    <Icon size={16} className="text-slate-500" />
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusColor}`}>{status}</span>
                </div>
                <p className="text-[10px] font-medium text-slate-400 mb-1">{label}</p>
                <p className="text-xl font-bold text-slate-800">{metric}</p>
                <p className="text-[10px] text-slate-400 mb-2">{metricSub}</p>
                <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${barColor} ${barW}`} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Legal Documents Editor */}
        <section>
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
            {/* Editor toolbar */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100 flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <h2 className="text-sm font-bold text-slate-800">Legal Documents Editor</h2>
                {/* Tab switcher */}
                <div className="flex items-center gap-0">
                  {(["Terms of Service", "Privacy Policy"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveDoc(tab)}
                      className={`px-3 py-1.5 text-xs font-semibold border-b-2 transition-all
                        ${activeDoc === tab ? "border-blue-600 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-700"}`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] text-slate-400">Draft saved 2 mins ago</span>
                <button className="text-xs font-semibold text-slate-600 hover:text-slate-800 transition-colors">Cancel</button>
                <button
                  onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2500); }}
                  className={`text-xs font-semibold px-4 py-1.5 rounded-xl transition-all shadow-sm
                    ${saved ? "bg-emerald-600 text-white" : "bg-blue-600 hover:bg-blue-700 text-white"}`}>
                  {saved ? "Published!" : "Publish Changes"}
                </button>
              </div>
            </div>

            {/* Rich toolbar */}
            <div className="flex items-center gap-2 px-5 py-2 border-b border-slate-50 bg-slate-50/50">
              {[Bold, Italic, Link2, Code].map((Icon, i) => (
                <button key={i} className="w-6 h-6 rounded flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-all">
                  <Icon size={12} />
                </button>
              ))}
              <div className="w-px h-4 bg-slate-200 mx-1" />
              <button className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-slate-700 transition-colors">
                <Eye size={12} /> Preview
              </button>
            </div>

            {/* Document textarea */}
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={16}
              className="w-full px-5 py-4 text-xs text-slate-700 leading-relaxed font-mono resize-none focus:outline-none"
            />
          </div>
        </section>

        {/* System Event Log Console */}
        <section>
          <div className="bg-slate-900 rounded-2xl shadow-lg overflow-hidden">
            {/* Console header */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <span className="text-[11px] font-bold text-slate-400 ml-2">Console :: System_Event_Logs</span>
              </div>
              <div className="flex items-center gap-2">
                <button className="text-slate-500 hover:text-slate-300 transition-colors"><RefreshCw size={12} /></button>
                <button className="text-slate-500 hover:text-slate-300 transition-colors text-xs">⊡</button>
              </div>
            </div>

            {/* Log entries */}
            <div className="px-4 py-3 font-mono text-[11px] flex flex-col gap-1.5">
              {CONSOLE_LOGS.map((log, i) => (
                <div key={i} className="flex items-start gap-3 flex-wrap">
                  <span className="text-slate-500 shrink-0">[{log.time}]</span>
                  <span className={`font-bold shrink-0 ${log.levelColor}`}>{log.level}:</span>
                  <span className="text-slate-300">{log.msg}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </SettingsLayout>
  );
}