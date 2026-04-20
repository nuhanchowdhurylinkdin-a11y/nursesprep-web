"use client";

import { useCallback, useEffect } from "react";
import { useNotificationListener } from "@/hooks/useNotifications";
import toast from "react-hot-toast";
import { Bell } from "lucide-react";

export default function NotificationListener() {
  const onNotification = useCallback((payload: any) => {
    console.log("Foreground notification received:", payload);
    const title = payload.notification?.title || "Notification";
    const body = payload.notification?.body || "";

    toast(
      (t) => (
        <div className="flex items-start gap-4 max-w-sm">
          <div className="mt-1 flex-shrink-0">
             <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                <Bell className="text-primary" size={20} />
             </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-slate-900 truncate">{title}</p>
            <p className="text-xs text-slate-500 line-clamp-2 mt-0.5">{body}</p>
            <div className="mt-2.5 flex items-center gap-3">
               <button 
                 onClick={() => toast.dismiss(t.id)}
                 className="text-[11px] font-bold text-primary hover:underline transition-all"
               >
                 View Details
               </button>
               <button 
                 onClick={() => toast.dismiss(t.id)}
                 className="text-[11px] font-bold text-slate-400 hover:text-slate-600 transition-all font-mono"
               >
                 Close
               </button>
            </div>
          </div>
        </div>
      ),
      {
        duration: 6000,
        position: "bottom-right",
      }
    );
  }, []);

  useNotificationListener(onNotification);

  return null;
}
