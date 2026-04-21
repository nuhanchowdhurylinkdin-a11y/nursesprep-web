"use client";

import { useEffect } from "react";
import { X, Clock, AlertCircle, Info, CheckCircle2, Bell } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface Notification {
  id: string;
  title: string;
  message?: string;
  body?: string;
  type: string;
  read: boolean;
  createdAt?: string;
}

interface NotificationModalProps {
  notification: Notification;
  onClose: () => void;
}

const getIcon = (type: string) => {
  switch (type?.toLowerCase()) {
    case "alert":   return <AlertCircle size={22} className="text-red-500" />;
    case "success": return <CheckCircle2 size={22} className="text-emerald-500" />;
    case "info":    return <Info size={22} className="text-blue-500" />;
    default:        return <Bell size={22} className="text-slate-400" />;
  }
};

const getIconBg = (type: string) => {
  switch (type?.toLowerCase()) {
    case "alert":   return "bg-red-50";
    case "success": return "bg-emerald-50";
    case "info":    return "bg-blue-50";
    default:        return "bg-slate-50";
  }
};

export default function NotificationModal({ notification, onClose }: NotificationModalProps) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notification-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md animate-in fade-in zoom-in-95 duration-200">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-all"
          aria-label="Close notification"
        >
          <X size={16} />
        </button>

        {/* Icon + Type */}
        <div className="px-6 pt-6 pb-4 flex flex-col items-center text-center gap-3">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${getIconBg(notification.type)}`}>
            {getIcon(notification.type)}
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            {notification.type || "Notification"}
          </span>
        </div>

        {/* Content */}
        <div className="px-6 pb-6 flex flex-col gap-3 text-center">
          <h2
            id="notification-modal-title"
            className="text-base font-bold text-slate-900 leading-snug"
          >
            {notification.title}
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            {notification.message || notification.body || "No additional details."}
          </p>
          {notification.createdAt && (
            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 mt-1">
              <Clock size={11} />
              <span>{formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-6">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-primary text-white text-sm font-bold hover:bg-blue-700 transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
