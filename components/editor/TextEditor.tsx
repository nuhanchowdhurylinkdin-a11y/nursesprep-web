import { useState, useRef } from "react";
import { Bold, Italic, Underline, List, Link2, Image as ImageIcon, Code, Plus, MousePointerClick } from "lucide-react";

interface TextEditorProps {
  value: string;
  onChange: (val: string) => void;
  label?: string;
  showVariables?: boolean;
  rows?: number;
}

export default function TextEditor({ 
  value, 
  onChange,
  label = "Content",
  showVariables = false,
  rows = 12,
}: TextEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const insertText = (before: string, after: string = "") => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end);
    const textBefore = value.substring(0, start);
    const textAfter = value.substring(end, value.length);

    const newText = textBefore + before + selectedText + after + textAfter;
    onChange(newText);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, start + before.length + selectedText.length);
    }, 0);
  };

  const handleAction = (action: string) => {
    switch (action) {
      case "bold":
        insertText("<b>", "</b>");
        break;
      case "italic":
        insertText("<i>", "</i>");
        break;
      case "underline":
        insertText("<u>", "</u>");
        break;
      case "list":
        insertText("<ul>\n  <li>", "</li>\n</ul>");
        break;
      case "link":
        insertText('<a href="https://example.com" class="text-blue-500 underline">', "</a>");
        break;
      case "image":
        insertText('<img src="https://via.placeholder.com/150" alt="', '" />');
        break;
      case "code":
        insertText('<code class="bg-gray-100 rounded px-1">', "</code>");
        break;
      case "button":
        insertText('<a href="{{dashboard_url}}" style="display: inline-block; background-color: #2563eb; color: #ffffff; padding: 10px 24px; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 12px 0;">', '</a>');
        break;
      default:
        break;
    }
  };

  const buttons = [
    { icon: Bold, action: "bold" },
    { icon: Italic, action: "italic" },
    { icon: Underline, action: "underline" },
    { icon: List, action: "list" },
    { icon: Link2, action: "link" },
    { icon: MousePointerClick, action: "button" },
    // { icon: ImageIcon, action: "image" },
    // { icon: Code, action: "code" },
  ];

  return (
    <div className="pt-3 pb-1">
      <div className="flex items-center justify-between mb-2">
        <label className="text-xs md:text-sm font-semibold text-slate-400 uppercase tracking-wider">{label}</label>
          {/* {showVariables && (
            <button type="button" className="flex items-center gap-1 text-[11px] font-semibold text-primary hover:text-blue-700 transition-colors">
              <Plus size={11} /> Insert Variable
            </button>
          )} */}
      </div>
      {/* Toolbar */}
      <div className="flex items-center gap-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-t-xl border-b-0">
        {buttons.map((btn, i) => (
          <button
            key={i}
            onClick={() => handleAction(btn.action)}
            className="w-6 h-6 rounded flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-all"
            type="button"
          >
            <btn.icon size={12} />
          </button>
        ))}
      </div>
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="w-full text-xs text-slate-600 leading-relaxed border border-slate-200 rounded-b-xl px-3.5 py-3 resize-none focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all font-mono"
      />
    </div>
  );
}
