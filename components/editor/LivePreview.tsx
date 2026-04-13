import Image from "next/image";

interface LivePreviewProps {
  mobile?: boolean;
  content: string;
  showHeader?: boolean;
  showFooter?: boolean;
  className?: string;
  isEmail?: boolean;
}

export default function LivePreview({ 
  mobile = false, 
  content, 
  showHeader = true, 
  showFooter = true,
  className = "",
  isEmail = false
}: LivePreviewProps) {
  
  let renderedContent = content;
  
  if (isEmail) {
    renderedContent = renderedContent
      .replace(/<span class="variable-tag">{{user_name}}<\/span>|{{user_name}}/g, 'Sarah Miller')
      .replace(/<span class="variable-tag">{{dashboard_url}}<\/span>|{{dashboard_url}}/g, 'https://app.nursepreppro.com/dashboard')
      .replace(/<span class="variable-tag">{{support_email}}<\/span>|{{support_email}}/g, 'support@nursepreppro.com')
      .replace(/<span class="variable-tag">{{plan_name}}<\/span>|{{plan_name}}/g, 'Pro Nurse');
  }

  // Handle line breaks if content is plain text
  if (!content.includes('<p>') && !content.includes('<br')) {
      renderedContent = renderedContent.replace(/\n/g, '<br />');
  }

  return (
    <div className={`bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm ${mobile ? "max-w-xs mx-auto" : "w-full"} ${className}`}>
      {/* header */}
      {showHeader && (
        <div className="bg-primary px-6 py-4 text-center">
          <div className="flex items-center justify-center gap-2">
            <div className="w-9 h-9 shadow-md bg-white rounded-xl flex items-center justify-center">
              <Image src="/images/logo.svg" alt="Logo" width={28} height={28} />
            </div>
            <span className="text-white text-sm font-bold">NursePrep Pro</span>
          </div>
        </div>
      )}

      {/* Body */}
      <div 
        className={`px-6 py-8 text-sm text-slate-700 leading-normal 
          [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:mb-4 [&_h1]:mt-6
          [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mb-3 [&_h2]:mt-5
          [&_h3]:text-lg [&_h3]:font-bold [&_h3]:mb-2 [&_h3]:mt-4
          [&_p]:mb-2 
          [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-4 
          [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:my-4 
          [&_li]:mb-2
          [&_button]:inline-flex [&_button]:items-center [&_button]:justify-center [&_button]:text-center [&_button]:w-fit [&_button]:h-auto
          [&_a]:inline-flex [&_a]:items-center [&_a]:justify-center [&_a]:leading-normal [&_a]:text-primary [&_a]:underline`} 
        dangerouslySetInnerHTML={{ __html: renderedContent }}
      />

      {/* Footer */}
      {showFooter && (
        <div className="bg-slate-50 border-t border-slate-100 px-6 py-4 text-center">
          <p className="text-[10px] text-slate-400">© {new Date().getFullYear()} NursePrep Pro. All rights reserved.</p>
          <div className="flex items-center justify-center gap-4 mt-2">
            {["Terms", "Privacy", "Contact"].map((l) => (
              <span key={l} className="text-[10px] text-slate-500 hover:text-primary cursor-pointer transition-colors">{l}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
