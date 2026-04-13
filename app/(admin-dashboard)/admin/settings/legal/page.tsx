"use client";

import { useState, useEffect } from "react";
import { RefreshCw, Globe, Database, Webhook, ArrowRightLeft } from "lucide-react";
import TextEditor from "@/components/editor/TextEditor";
import SettingsLayout from "@/components/layout/SettingsLayout";
import TabSwitcher from "@/components/ui/TabSwitcher";
import { toast } from "react-hot-toast";
import { 
  useGetLegalContentQuery, 
  useUpdateLegalContentMutation, 
  useGetSystemHealthQuery 
} from "@/redux/features/api/admin/adminLegalSettingsApi";
import { LegalType } from "@/types/admin/adminLegalSettingsTypes";

const TAB_TO_ID: Record<"Terms of Service" | "Privacy Policy", LegalType> = {
  "Terms of Service": "terms-of-service",
  "Privacy Policy": "privacy-policy",
};

const TERMS_OF_SERVICE = `# Terms of Service for NursePrep Pro

## 1. Acceptance of Terms
By accessing the NursePrep Pro Medical SaaS platform, you agree to be bound by these Terms of Service and all applicable laws and regulations.

## 2. Professional Disclaimer
The content provided on NursePrep Pro is for educational and study preparation purposes only. It does not constitute medical advice or certification to practice. Users must verify all clinical data with official medical textbooks and institutional protocols.

## 3. Account Security
You are responsible for maintaining the confidentiality of your account credentials. Any suspicious activity must be reported to support@nursepreppro.com immediately.

## 4. Subscription and Payments
Access to premium prep materials requires an active subscription. Payments are processed securely via Stripe. All fees are non-refundable once the study materials have been accessed.`;

export default function LegalPrivacyPage() {
  const [activeDoc, setActiveDoc] = useState<"Terms of Service" | "Privacy Policy">("Terms of Service");
  const [content, setContent] = useState("");

  const activeDocId = TAB_TO_ID[activeDoc];

  // Queries
  const { data: legalRes, isFetching: isFetchingLegal } = useGetLegalContentQuery(activeDocId);
  const { data: healthRes, isFetching: isFetchingHealth, refetch: refetchHealth } = useGetSystemHealthQuery();
  const [updateLegal, { isLoading: isUpdating }] = useUpdateLegalContentMutation();

  const legalData = legalRes?.data;
  const healthData = healthRes?.data;

  // Sync content state
  useEffect(() => {
    if (legalData) {
      setContent(legalData.content || "");
    }
  }, [legalData]);

  const handleTabChange = (tab: "Terms of Service" | "Privacy Policy") => {
    setActiveDoc(tab);
    setContent(""); // clear briefly while fetching new tab
  };

  const handleSave = async () => {
    try {
      await updateLegal({ type: activeDocId, body: { content } }).unwrap();
      toast.success(`${activeDoc} published successfully`);
    } catch (err) {
      toast.error(`Failed to publish ${activeDoc}`);
    }
  };

  const handleRefreshHealth = async () => {
    const res = await refetchHealth();
    if (res.isSuccess) {
      toast.success("System health updated");
    } else {
      toast.error("Failed to refresh system health");
    }
  };

  // Build Health Items dynamically
  const HEALTH_ITEMS = [
    { 
      icon: Globe, 
      label: "Web Application", 
      metric: healthData ? `${healthData.web_application.uptime}${healthData.web_application.uptime_unit === 'percent' ? '%' : ''}` : "...", 
      metricSub: "Uptime", 
      status: healthData?.web_application.status || "Checking", 
      statusColor: healthData?.web_application.status === 'Operational' ? "text-emerald-600 bg-emerald-50 border-emerald-100" : "text-amber-600 bg-amber-50 border-amber-100", 
      barColor: healthData?.web_application.status === 'Operational' ? "bg-emerald-500" : "bg-amber-400", 
      barW: "w-full" 
    },
    { 
      icon: Webhook, 
      label: "Core API Cluster", 
      metric: healthData ? `${healthData.core_api_cluster.latency}${healthData.core_api_cluster.latency_unit}` : "...", 
      metricSub: "Latency", 
      status: healthData?.core_api_cluster.status || "Checking", 
      statusColor: healthData?.core_api_cluster.status === 'Operational' ? "text-emerald-600 bg-emerald-50 border-emerald-100" : "text-amber-600 bg-amber-50 border-amber-100", 
      barColor: healthData?.core_api_cluster.status === 'Operational' ? "bg-emerald-500" : "bg-amber-400", 
      barW: healthData?.core_api_cluster.latency && healthData.core_api_cluster.latency < 100 ? "w-4/5" : "w-1/2" 
    },
    { 
      icon: Database, 
      label: "Main Database", 
      metric: healthData ? `${healthData.main_database.requests_per_sec}${healthData.main_database.requests_unit}` : "...", 
      metricSub: "Req/s", 
      status: healthData?.main_database.status || "Checking", 
      statusColor: healthData?.main_database.status === 'Connected' ? "text-primary bg-blue-50 border-blue-100" : "text-amber-600 bg-amber-50 border-amber-100", 
      barColor: healthData?.main_database.status === 'Connected' ? "bg-blue-500" : "bg-amber-400", 
      barW: "w-3/4" 
    },
    { 
      icon: ArrowRightLeft , 
      label: "Stripe Webhooks", 
      metric: healthData?.stripe_webhooks.sync_status || "...", 
      metricSub: "Live Sync", 
      status: healthData?.stripe_webhooks.processing_state || "Checking", 
      statusColor: healthData?.stripe_webhooks.processing_state === 'Processing' ? "text-amber-600 bg-amber-50 border-amber-100" : "text-emerald-600 bg-emerald-50 border-emerald-100", 
      barColor: healthData?.stripe_webhooks.processing_state === 'Processing' ? "bg-amber-400" : "bg-emerald-500", 
      barW: "w-2/3" 
    },
  ];

  return (
    <SettingsLayout activeNav="Legal & Privacy">
      <div className="flex flex-col gap-5 w-full">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-400">
          <span className="hover:text-primary cursor-pointer transition-colors">Settings</span>
          <span>›</span>
          <span className="text-slate-800 font-semibold text-sm">Platform Status &amp; Legal</span>
        </nav>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Platform Status &amp; Legal</h1>
            <p className="text-sm text-slate-400 mt-0.5">Monitor real-time infrastructure health and manage legal compliance documents.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs text-slate-400">Last sync:</p>
              <p className="text-[11px] font-semibold text-slate-600">
                 {isFetchingHealth ? "Syncing..." : "Just now"}
              </p>
            </div>
            <button 
              onClick={handleRefreshHealth}
              disabled={isFetchingHealth}
              className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 px-3.5 py-2 rounded-xl hover:border-blue-300 transition-all shadow-sm disabled:opacity-50 cursor-pointer">
              <RefreshCw size={13} className={isFetchingHealth ? "animate-spin" : ""} /> Refresh All
            </button>
          </div>
        </div>

        {/* Live System Health */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <h2 className="text-sm md:text-lg font-bold text-slate-800">Live System Health</h2>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {HEALTH_ITEMS.map(({ icon: Icon, label, metric, metricSub, status, statusColor, barColor, barW }) => (
              <div key={label} className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                    <Icon size={24} className="text-primary" />
                  </div>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${statusColor}`}>{status}</span>
                </div>
                <p className="text-xs font-medium text-slate-400 mb-1">{label}</p>
                <p className="text-xl font-bold text-slate-800">{metric}</p>
                <p className="text-xs text-slate-400 mb-2">{metricSub}</p>
                <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${barColor} ${barW}`} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Legal Documents Editor */}
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="relative bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden flex flex-col min-h-[500px]">
              {isFetchingLegal ? (
                <div className="absolute inset-0 z-10 bg-white/50 backdrop-blur-sm flex items-center justify-center">
                  <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                </div>
              ) : null}
              {/* Editor toolbar */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100 flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <h2 className="text-sm md:text-base font-bold text-slate-800">Editor</h2>
                  {/* Tab switcher */}
                  <TabSwitcher 
                    tabs={["Terms of Service", "Privacy Policy"]} 
                    activeTab={activeDoc} 
                    onTabChange={handleTabChange} 
                  />
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] text-slate-400">
                    {legalData?.updated_at ? `Published: ${new Date(legalData.updated_at).toLocaleDateString()}` : "Draft ready"}
                  </span>
                  <button 
                    onClick={() => setContent(legalData?.content || "")}
                    className="text-xs cursor-pointer font-semibold text-slate-600 hover:text-slate-800 transition-colors">
                    Revert
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={isUpdating || isFetchingLegal}
                    className={`text-xs font-semibold px-4 cursor-pointer py-1.5 rounded-xl transition-all shadow-sm disabled:opacity-50
                      ${isUpdating ? "bg-emerald-600 text-white" : "bg-primary hover:bg-blue-700 text-white"}`}>
                    {isUpdating ? "Publishing..." : "Publish Changes"}
                  </button>
                </div>
              </div>

              {/* Document Editor */}
              <div className="px-5 pb-5 flex-1">
                <TextEditor 
                  value={content} 
                  onChange={setContent} 
                  label={`${activeDoc} Document`} 
                  rows={26} 
                />
              </div>
            </div>

            {/* Preview Section */}
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden flex flex-col min-h-[500px]">
              <div className="px-5 py-3 border-b border-slate-100">
                <h2 className="text-sm md:text-base font-bold text-slate-800">Live Preview</h2>
              </div>
              <div className="px-5 py-4 overflow-y-auto h-[600px] text-sm text-slate-700 whitespace-pre-wrap leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:text-blue-600 [&_a]:underline" 
                   dangerouslySetInnerHTML={{ __html: content }} />
            </div>
          </div>
        </section>
      </div>
    </SettingsLayout>
  );
}