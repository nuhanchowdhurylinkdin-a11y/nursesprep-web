"use client";

import { useState } from "react";
import {
  History, Plus, RotateCcw, RotateCw, Send, Save,
  Monitor, Smartphone, Bold, Italic, Underline,
  List, Link2, Image, Code,
} from "lucide-react";
import SettingsLayout from "@/components/layout/SettingsLayout";

// ─── Template cards data ──────────────────────────────────────────────────────
const TEMPLATES = [
  {
    id: "welcome",
    icon: "👋",
    iconBg: "bg-blue-50",
    label: "Welcome Email",
    desc: "Sent to new users immediately after registration to confirm their account.",
    modified: "2h ago",
    version: null,
    active: true,
    editing: true,
  },
  {
    id: "payment_failed",
    icon: "⚠️",
    iconBg: "bg-red-50",
    label: "Payment Failed",
    desc: "Triggered when a subscription renewal fails after 3 attempts.",
    modified: "3d ago",
    version: "v2.4",
    active: false,
    editing: false,
  },
  {
    id: "trial_ending",
    icon: "🔕",
    iconBg: "bg-amber-50",
    label: "Trial Ending",
    desc: "Sent 48 hours before the 7-day free trial period expires.",
    modified: "1w ago",
    version: "v1.0",
    active: false,
    editing: false,
  },
  {
    id: "password_reset",
    icon: "🔄",
    iconBg: "bg-slate-50",
    label: "Password Reset",
    desc: "Standard security email with a unique token-based reset link.",
    modified: "Oct 12",
    version: "v3.2",
    active: false,
    editing: false,
  },
];

const INITIAL_CONTENT = `Hi <span class="variable-tag">{{user_name}}</span>,

We're thrilled to have you join NursePrep Pro! You've taken a huge step toward acing your certification exams.

To get started, we recommend exploring your personalized study dashboard here: <span class="variable-tag">{{dashboard_url}}</span>.

If you have any questions, our support team is always available at <span class="variable-tag">{{support_email}}</span>.

Best,
The NursePrep Team`;

const VARIABLES = ["{{user_name}}", "{{user_email}}", "{{plan_name}}", "{{dashboard_url}}", "{{current_date}}"];

// ─── Live Preview ─────────────────────────────────────────────────────────────
function LivePreview({ mobile }: { mobile: boolean }) {
  return (
    <div className={`bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm ${mobile ? "max-w-xs mx-auto" : "w-full"}`}>
      {/* Email header */}
      <div className="bg-blue-600 px-6 py-4 text-center">
        <div className="flex items-center justify-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center">
            <span className="text-white text-xs font-bold">N</span>
          </div>
          <span className="text-white text-sm font-bold">NursePrep Pro</span>
        </div>
      </div>
      {/* Body */}
      <div className="px-6 py-5 text-xs text-slate-700 leading-relaxed">
        <p className="mb-2">Hi <strong className="text-blue-600">Sarah Miller</strong>,</p>
        <p className="mb-3">We&apos;re thrilled to have you join NursePrep Pro! You&apos;ve taken a huge step toward acing your certification exams.</p>
        <p className="mb-4">To get started, we recommend exploring your personalized study dashboard here:</p>
        <div className="text-center mb-4">
          <span className="inline-block bg-blue-600 text-white text-xs font-semibold px-5 py-2 rounded-xl">Go to My Dashboard</span>
        </div>
        <p className="mb-3">If you have any questions, our support team is always available at <span className="text-blue-600 underline">support@nursepreppro.com</span>.</p>
        <p className="mb-0.5">Best</p>
        <p className="font-bold">The NursePrep Team</p>
      </div>
      {/* Footer */}
      <div className="bg-slate-50 border-t border-slate-100 px-4 py-3 text-center">
        <p className="text-[9px] text-slate-400">© 2023 NursePrep Pro Medical SaaS. 123 Healthcare Blvd, Suite 400, Help</p>
        <div className="flex items-center justify-center gap-3 mt-1">
          {["Unsubscribe", "Privacy Policy", "Help Center"].map((l) => (
            <span key={l} className="text-[9px] text-blue-500 cursor-pointer">{l}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function EmailTemplatesPage() {
  const [activeTemplate, setActiveTemplate] = useState("welcome");
  const [subject, setSubject] = useState("Welcome to the team, {{user_name}}! 🎉");
  const [content, setContent] = useState(INITIAL_CONTENT);
  const [previewMobile, setPreviewMobile] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <SettingsLayout activeNav="Email Templates">
      <div className="flex flex-col gap-5 w-full">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-400">
          <span className="hover:text-blue-600 cursor-pointer transition-colors">System Config</span>
          <span>/</span>
          <span className="text-slate-600 font-semibold">Email Templates</span>
        </nav>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Email Templates</h1>
            <p className="text-sm text-slate-400 mt-0.5 max-w-lg">
              Create, edit, and manage automated transactional emails sent to NursePrep Pro users.<br />
              Use dynamic variables to personalize communications.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-white border border-slate-200 px-3 py-2 rounded-xl hover:border-blue-300 transition-all">
              <History size={13} /> History
            </button>
            <button className="flex items-center gap-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-xl transition-colors shadow-sm">
              <Plus size={13} /> Create Template
            </button>
          </div>
        </div>

        {/* Template cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {TEMPLATES.map((t) => (
            <div
              key={t.id}
              onClick={() => setActiveTemplate(t.id)}
              className={`bg-white border rounded-2xl px-4 py-4 cursor-pointer transition-all hover:shadow-md
                ${activeTemplate === t.id ? "border-blue-300 shadow-sm ring-1 ring-blue-200" : "border-slate-100 shadow-sm"}`}
            >
              {t.active && (
                <div className="flex justify-end mb-1">
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">Active</span>
                </div>
              )}
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg mb-2 ${t.iconBg}`}>{t.icon}</div>
              <p className="text-xs font-bold text-slate-800 mb-1">{t.label}</p>
              <p className="text-[10px] text-slate-400 leading-relaxed mb-2">{t.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-slate-300">Modified {t.modified}</span>
                {t.version && <span className="text-[10px] text-slate-400">{t.version}</span>}
                {t.editing && <span className="text-[10px] font-bold text-blue-600">Editing Now</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Editor + Preview two-column */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-4">

          {/* Editor */}
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
            {/* Editor header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center text-sm">✉️</div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Welcome Email</p>
                  <p className="text-[10px] text-slate-400">Editing: main_welcome_template.html</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-colors"><RotateCcw size={13} /></button>
                <button className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-colors"><RotateCw size={13} /></button>
                <button className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 border border-slate-200 px-3 py-1.5 rounded-lg hover:border-blue-300 transition-all">
                  <Send size={12} /> Send Test
                </button>
                <button
                  onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2500); }}
                  className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all shadow-sm
                    ${saved ? "bg-emerald-600 text-white" : "bg-blue-600 hover:bg-blue-700 text-white"}`}>
                  <Save size={12} /> {saved ? "Saved!" : "Save Changes"}
                </button>
              </div>
            </div>

            {/* Subject */}
            <div className="px-5 py-3 border-b border-slate-50">
              <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Subject Line</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full text-sm text-slate-700 border border-slate-200 rounded-xl px-3.5 py-2 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all"
              />
            </div>

            {/* Content editor */}
            <div className="px-5 pt-3 pb-1">
              <div className="flex items-center justify-between mb-2">
                <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Email Content</label>
                <button className="flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                  <Plus size={11} /> Insert Variable
                </button>
              </div>
              {/* Toolbar */}
              <div className="flex items-center gap-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-t-xl border-b-0">
                {[Bold, Italic, Underline, List, Link2, Image, Code].map((Icon, i) => (
                  <button key={i} className="w-6 h-6 rounded flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-all">
                    <Icon size={12} />
                  </button>
                ))}
              </div>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={12}
                className="w-full text-xs text-slate-600 leading-relaxed border border-slate-200 rounded-b-xl px-3.5 py-3 resize-none focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all font-mono"
              />
            </div>

            {/* Available variables */}
            <div className="px-5 py-3 border-t border-slate-50">
              <p className="text-[10px] font-semibold text-slate-400 mb-2">Available Variables</p>
              <div className="flex flex-wrap gap-1.5">
                {VARIABLES.map((v) => (
                  <span key={v} className="text-[10px] font-mono font-semibold text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors">
                    {v}
                  </span>
                ))}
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
                  className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${!previewMobile ? "bg-blue-50 text-blue-600" : "text-slate-400 hover:bg-slate-100"}`}>
                  <Monitor size={13} />
                </button>
                <button
                  onClick={() => setPreviewMobile(true)}
                  className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${previewMobile ? "bg-blue-50 text-blue-600" : "text-slate-400 hover:bg-slate-100"}`}>
                  <Smartphone size={13} />
                </button>
              </div>
            </div>
            <LivePreview mobile={previewMobile} />
            <p className="text-[10px] text-slate-400 text-center">Note: Dynamic values like &ldquo;Sarah Miller&rdquo; are populated from sample test data.</p>
          </div>
        </div>
      </div>
    </SettingsLayout>
  );
}