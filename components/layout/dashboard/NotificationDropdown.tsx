"use client";

import { useState } from "react";
import { 
  useGetNotificationsQuery, 
  useMarkAsReadMutation, 
  useMarkAllAsReadMutation, 
  useClearAllNotificationsMutation 
} from "@/redux/features/api/user/notificationApi";
import { Bell, CheckCheck, Trash2, X, Clock, AlertCircle, Info, CheckCircle2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import toast from "react-hot-toast";
import NotificationModal from "./NotificationModal";

export default function NotificationDropdown({ onClose }: { onClose: () => void }) {
  const { data: notificationsRes, isLoading } = useGetNotificationsQuery();
  const [markAsRead] = useMarkAsReadMutation();
  const [markAllAsRead] = useMarkAllAsReadMutation();
  const [clearAll] = useClearAllNotificationsMutation();
  const [selectedNotification, setSelectedNotification] = useState<any | null>(null);

  const notifications = notificationsRes?.data || [];

  const handleMarkAsRead = async (id: string) => {
    try {
      await markAsRead(id).unwrap();
    } catch (err) {
      console.error("Failed to mark notification as read:", err);
    }
  };

  const handleNotificationClick = async (notification: any) => {
    setSelectedNotification(notification);
    if (!notification.read) {
      await handleMarkAsRead(notification.id);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsRead().unwrap();
      toast.success("All notifications marked as read");
    } catch (err) {
      toast.error("Failed to mark all as read");
    }
  };

  const handleClearAll = async () => {
    try {
      await clearAll().unwrap();
      toast.success("Notifications cleared");
      onClose();
    } catch (err) {
      toast.error("Failed to clear notifications");
    }
  };

  const getIcon = (type: string) => {
    switch (type?.toLowerCase()) {
      case "alert": return <AlertCircle size={14} className="text-red-500" />;
      case "success": return <CheckCircle2 size={14} className="text-emerald-500" />;
      case "info": return <Info size={14} className="text-blue-500" />;
      default: return <Bell size={14} className="text-slate-400" />;
    }
  };

  const getIconBg = (type: string) => {
    switch (type?.toLowerCase()) {
      case "alert": return "bg-red-50";
      case "success": return "bg-emerald-50";
      case "info": return "bg-blue-50";
      default: return "bg-slate-50";
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-30" onClick={onClose} />
      <div className="absolute right-0 mt-3 w-80 md:w-96 bg-white border border-slate-100 rounded-2xl shadow-2xl z-40 overflow-hidden flex flex-col animate-in fade-in slide-in-from-top-2 duration-200">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-50 flex items-center justify-between bg-white sticky top-0">
          <div>
            <h3 className="text-sm font-bold text-slate-800">Notifications</h3>
            <p className="text-[10px] text-slate-400 font-medium">You have {notifications.filter(n => !n.read).length} unread messages</p>
          </div>
          <div className="flex items-center gap-1.5">
            <button 
               onClick={handleMarkAllAsRead}
               title="Mark all as read"
               className="w-8 h-8 rounded-lg hover:bg-blue-50 flex items-center justify-center text-slate-400 hover:text-primary transition-all"
            >
              <CheckCheck size={16} />
            </button>
            <button 
               onClick={handleClearAll}
               title="Clear all"
               className="w-8 h-8 rounded-lg hover:bg-red-50 flex items-center justify-center text-slate-400 hover:text-red-500 transition-all"
            >
              <Trash2 size={16} />
            </button>
            <button onClick={onClose} className="lg:hidden w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 transition-all ml-1">
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto max-h-[400px] min-h-[100px]">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 gap-3">
               <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
               <p className="text-xs text-slate-400 font-medium">Loading notifications...</p>
            </div>
          ) : notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
               <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4">
                  <Bell size={28} className="text-slate-200" />
               </div>
               <p className="text-sm font-bold text-slate-800">No Notifications Yet</p>
               <p className="text-xs text-slate-400 mt-1 leading-relaxed">We&apos;ll notify you when something important happens.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-50">
              {notifications.map((n) => (
                <div 
                  key={n.id} 
                  className={`px-5 py-4 flex gap-3 transition-colors cursor-pointer hover:bg-slate-50/80 ${!n.read ? "bg-blue-50/30" : ""}`}
                  onClick={() => handleNotificationClick(n)}
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${getIconBg(n.type)}`}>
                    {getIcon(n.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                       <p className={`text-xs leading-snug ${!n.read ? "font-bold text-slate-900" : "font-medium text-slate-700"}`}>
                        {n.title}
                       </p>
                       {!n.read && <span className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />}
                    </div>
                    <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5 leading-relaxed">
                      {n.message || n.body}
                    </p>
                    <div className="flex items-center gap-1.5 mt-2 text-[10px] text-slate-400">
                      <Clock size={10} />
                      <span>{n.createdAt ? formatDistanceToNow(new Date(n.createdAt), { addSuffix: true }) : "just now"}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {notifications.length > 0 && (
          <div className="px-5 py-3 border-t border-slate-50 bg-slate-50/50">
             <button className="w-full py-2 text-xs font-bold text-primary hover:text-blue-700 transition-colors">
                View All Notifications
             </button>
          </div>
        )}
      </div>
      {selectedNotification && (
        <NotificationModal
          notification={selectedNotification}
          onClose={() => setSelectedNotification(null)}
        />
      )}
    </>
  );
}
