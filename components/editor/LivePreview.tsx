import Image from "next/image";

export default function LivePreview({ mobile, content }: { mobile: boolean; content: string }) {
  const renderedContent = content
    .replace(/<span class="variable-tag">{{user_name}}<\/span>|{{user_name}}/g, 'Sarah Miller')
    .replace(/<span class="variable-tag">{{dashboard_url}}<\/span>|{{dashboard_url}}/g, 'https://app.nursepreppro.com/dashboard')
    .replace(/<span class="variable-tag">{{support_email}}<\/span>|{{support_email}}/g, 'support@nursepreppro.com')
    .replace(/<span class="variable-tag">{{plan_name}}<\/span>|{{plan_name}}/g, 'Pro Nurse')
    .replace(/\n/g, '<br />');

  return (
    <div className={`bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm ${mobile ? "max-w-xs mx-auto" : "w-full"}`}>
      {/* Email header */}
      <div className="bg-primary px-6 py-4 text-center">
        <div className="flex items-center justify-center gap-2">
         <div className="w-9 h-9 shadow-md  rounded-xl flex items-center justify-center">
                    <Image src="/images/logo.svg" alt="Logo" width={28} height={28} />
                  </div>
          <span className="text-white text-sm font-bold">NursePrep Pro</span>
        </div>
      </div>
      {/* Body */}
      <div 
        className="px-6 py-5 text-xs text-slate-700 leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:my-2 [&_li]:mb-1" 
        dangerouslySetInnerHTML={{ __html: renderedContent }}
      />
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
