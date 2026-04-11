"use client";

import { useState, useEffect } from "react";
import {
  Plus, RotateCcw, RotateCw, Send, Save,
  Monitor, Smartphone,
  Hand,
  CircleAlert,
  BellRing,
  RefreshCw,
  Edit,
  NotebookPen,
} from "lucide-react";
import SettingsLayout from "@/components/layout/SettingsLayout";
import Button from "@/components/ui/Button";
import LivePreview from "@/components/editor/LivePreview";
import TextEditor from "@/components/editor/TextEditor";
import { toast } from "react-hot-toast";
import { 
  useGetEmailTemplateQuery, 
  useUpdateEmailTemplateMutation 
} from "@/redux/features/api/admin/adminEmailSettingsApi";
import { EmailTemplateType } from "@/types/admin/adminEmailSettingsTypes";

const TEMPLATES: {
  id: EmailTemplateType;
  icon: any;
  label: string;
  desc: string;
  modified: string;
  version: string | null;
  active: boolean;
  editing: boolean;
}[] = [
  {
    id: "welcome-email",
    icon: Hand,
    label: "Welcome Email",
    desc: "Sent to new users immediately after registration to confirm their account.",
    modified: "2h ago",
    version: null,
    active: true,
    editing: true,
  },
  {
    id: "payment-failed-email",
    icon: CircleAlert,
    label: "Payment Failed",
    desc: "Triggered when a subscription renewal fails after 3 attempts.",
    modified: "3d ago",
    version: "v2.4",
    active: false,
    editing: false,
  },
  {
    id: "trail-end-email",
    icon: BellRing,
    label: "Trial Ending",
    desc: "Sent 48 hours before the 7-day free trial period expires.",
    modified: "1w ago",
    version: "v1.0",
    active: false,
    editing: false,
  },
  {
    id: "password-reset-email",
    icon: RefreshCw,
    label: "Password Reset",
    desc: "Standard security email with a unique token-based reset link.",
    modified: "Oct 12",
    version: "v3.2",
    active: false,
    editing: false,
  },
];

export default function EmailTemplatesPage() {
  const [activeTemplate, setActiveTemplate] = useState<EmailTemplateType>("welcome-email");
  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");
  const [previewMobile, setPreviewMobile] = useState(false);

  const { data: response, isLoading, isFetching } = useGetEmailTemplateQuery(activeTemplate);
  const [updateTemplate, { isLoading: isUpdating }] = useUpdateEmailTemplateMutation();

  const templateData = response?.data;

  useEffect(() => {
    if (templateData) {
      setSubject(templateData.subject);
      setContent(templateData.htmlContent);
    }
  }, [templateData]);

  const handleTemplateSelect = (id: EmailTemplateType) => {
    setActiveTemplate(id);
    setSubject("");
    setContent("");
  };

  const handleSave = async () => {
    if (!templateData) return;
    try {
      await updateTemplate({
        type: activeTemplate,
        body: {
          subject,
          htmlContent: content,
          textContent: templateData.textContent,
          description: templateData.description,
          isActive: templateData.isActive,
        }
      }).unwrap();
      toast.success("Template saved successfully");
    } catch (error) {
      toast.error("Failed to save template");
    }
  };

  return (
    <SettingsLayout activeNav="Email Templates">
      <div className="flex flex-col gap-5 w-full">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-400">
          <span className="hover:text-primary cursor-pointer transition-colors">System Config</span>
          <span>/</span>
          <span className="text-slate-800 md:text-sm font-semibold">Email Templates</span>
        </nav>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Email Templates</h1>
            <p className="text-sm md:text-base text-gray-600 mt-0.5 max-w-2xl">
              Create, edit, and manage automated transactional emails sent to NursePrep Pro users.
              Use dynamic variables to personalize communications.
            </p>
          </div>
          {/* <div className="flex items-center gap-2 shrink-0">
            <Button
              icon={<Plus size={20} />}
              iconPosition="left"
              variant={"primary"}
              onClick={handleSave}
              disabled={isUpdating || isFetching}
            >
              {isUpdating ? "Saving..." : "Save Changes"}
            </Button>
          </div> */}
        </div>

        {/* Template cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {TEMPLATES.map((t) => (
            <div
              key={t.id}
              onClick={() => handleTemplateSelect(t.id)}
              className={`bg-white border rounded-2xl px-4 py-4 cursor-pointer transition-all hover:shadow-md
                ${activeTemplate === t.id ? "border-blue-300 shadow-sm ring-1 ring-blue-200" : "border-slate-100 shadow-sm"}`}
            >
              {t.active && (
                <div className="flex justify-end mb-1">
                  <span className="text-xs md:text-sm font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">Active</span>
                </div>
              )}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg mb-2 ${activeTemplate === t.id ? "bg-blue-50" : "bg-slate-100"}`}>
                <t.icon size={28} className={activeTemplate === t.id ? "text-primary" + (t.id === "welcome-email" ? " rotate-45" : "") : "text-gray-600"} />
              </div>
              <p className="text-sm md:text-xl font-bold text-slate-800 mb-1">{t.label}</p>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed mb-2">{t.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs md:text-sm text-slate-300">Modified {t.modified}</span>
                {t.version && <span className="text-xs md:text-sm text-slate-400">{t.version}</span>}
                {t.editing && <span className="text-xs md:text-sm font-bold text-primary">Editing Now</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Editor + Preview two-column */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-4">

          {/* Editor */}
          <div className="relative bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden min-h-[400px]">
            {isLoading || isFetching ? (
              <div className="absolute inset-0 z-10 bg-white/50 backdrop-blur-sm flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            ) : null}

            {/* Editor header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <NotebookPen size={20} className="text-primary" />
                <div>
                  <p className="text-xs font-bold text-slate-800">{TEMPLATES.find(t => t.id === activeTemplate)?.label}</p>
                  <p className="text-xs md:text-sm text-slate-400">Editing: main_{activeTemplate}_template.html</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {/* <button className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-colors"><RotateCcw size={13} /></button>
                <button className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-colors"><RotateCw size={13} /></button>
                <button className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 border border-slate-200 px-3 py-1.5 rounded-lg hover:border-blue-300 transition-all">
                  <Send size={12} /> Send Test
                </button> */}
                <button
                  onClick={handleSave}
                  disabled={isUpdating || isFetching}
                  className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg transition-all shadow-sm disabled:opacity-50
                    ${isUpdating ? "bg-emerald-600 text-white" : "bg-primary hover:bg-blue-700 text-white"}`}>
                  <Save size={12} /> {isUpdating ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>

            {/* Subject */}
            <div className="px-5 py-3 border-b border-slate-50">
              <label className="block text-xs md:text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Subject Line</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Loading..."
                className="w-full text-sm text-slate-700 border border-slate-200 rounded-xl px-3.5 py-2 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"
              />
            </div>

            {/* Content editor */}
            <div className="px-5">
              <TextEditor 
                value={content} 
                onChange={setContent} 
                label="Email Content" 
                showVariables={true} 
              />
            </div>

            {/* Available variables */}
            <div className="px-5 py-3 border-t border-slate-50">
              <p className="text-xs md:text-sm font-semibold text-slate-400 mb-2">Available Variables</p>
              <div className="flex flex-wrap gap-1.5">
                {templateData?.availableVariables && Object.keys(templateData.availableVariables).map((v) => (
                  <span 
                    key={v} 
                    title={templateData.availableVariables[v]}
                    className="text-xs md:text-sm font-mono font-semibold text-primary bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors"
                  >
                    {v}
                  </span>
                ))}
                {!templateData?.availableVariables && (
                   <span className="text-xs text-slate-400">Loading variables...</span>
                )}
              </div>
            </div>
          </div>

          {/* Preview panel */}
          <div className="flex flex-col gap-3">
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm px-4 py-3 flex items-center justify-between">
              <p className="text-xs font-bold text-slate-700">Live Preview</p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPreviewMobile(false)}
                  className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${!previewMobile ? "bg-blue-50 text-primary" : "text-slate-400 hover:bg-slate-100"}`}>
                  <Monitor size={13} />
                </button>
                <button
                  onClick={() => setPreviewMobile(true)}
                  className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${previewMobile ? "bg-blue-50 text-primary" : "text-slate-400 hover:bg-slate-100"}`}>
                  <Smartphone size={13} />
                </button>
              </div>
            </div>
            <LivePreview mobile={previewMobile} content={content} />
            <p className="text-xs md:text-sm text-slate-400 text-center">Note: Dynamic values like &ldquo;Sarah Miller&rdquo; are populated from sample test data.</p>
          </div>
        </div>
      </div>
    </SettingsLayout>
  );
}