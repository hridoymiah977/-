import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Bell, CheckSquare, Sparkles, MessageCircle } from "lucide-react";
import { SystemNotification } from "../types";

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: SystemNotification[];
  onMarkAllRead: () => void;
  onClear: () => void;
}

export default function NotificationDrawer({ isOpen, onClose, notifications, onMarkAllRead, onClear }: NotificationDrawerProps) {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <AnimatePresence>
      {isOpen && (
        <React.Fragment>
          {/* Backdrop */}
          <motion.div
            id="notif-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50 pointer-events-auto"
          />

          {/* Drawer Body - Slide Right/Left */}
          <motion.div
            id="notif-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full md:w-[400px] bg-slate-50 z-50 flex flex-col shadow-2xl overflow-hidden text-slate-800"
          >
            {/* Header */}
            <div className="p-4 border-b border-slate-200 bg-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="h-9 w-9 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 relative">
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-0 right-0 h-2.5 w-2.5 bg-red-500 rounded-full animate-ping" />
                  )}
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-slate-800">ঘোষণা ও আপডেট ({notifications.length})</h3>
                  <p className="text-xs text-slate-400">তাত্ক্ষণিক ডেলিভারি ও সার্ভিস নোটিফিকেশন</p>
                </div>
              </div>
              <button
                id="btn-close-notif"
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
              >
                <X className="h-5.5 w-5.5" />
              </button>
            </div>

            {/* Quick Actions */}
            <div className="px-4 py-2 bg-slate-100 border-b border-slate-200 text-xs text-slate-600 flex justify-between items-center">
              <button
                id="btn-mark-all-read"
                onClick={onMarkAllRead}
                disabled={unreadCount === 0}
                className="hover:text-indigo-600 flex items-center gap-1 font-semibold transition disabled:opacity-50 cursor-pointer"
              >
                <CheckSquare className="h-3.5 w-3.5" />
                সব পঠিত করুন ({unreadCount})
              </button>
              <button
                id="btn-clear-notif"
                onClick={onClear}
                className="hover:text-red-500 transition cursor-pointer"
              >
                মুছে ফেলুন
              </button>
            </div>

            {/* Notification list */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 no-scrollbar">
              {notifications.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-2">
                  <Bell className="h-12 w-12 opacity-20" />
                  <p className="text-sm font-medium">কোনো নোটিফিকেশন নেই।</p>
                  <p className="text-xs opacity-80">নতুন অর্ডার বা আপডেট আসলে এখানে প্রদর্শিত হবে।</p>
                </div>
              ) : (
                notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`p-4 rounded-xl border transition relative flex gap-3 ${
                      notif.read
                        ? "bg-white border-slate-200/60"
                        : "bg-indigo-50/40 border-indigo-200 shadow-sm"
                    }`}
                  >
                    {!notif.read && (
                      <span className="absolute top-4 right-4 h-2 w-2 bg-indigo-500 rounded-full" />
                    )}

                    <div className="mt-0.5">
                      {notif.title.includes("অর্ডার") || notif.title.includes("ডেলিভারি") ? (
                        <div className="h-8 w-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-xs shrink-0">
                          📦
                        </div>
                      ) : notif.title.includes("রিচার্জ") ? (
                        <div className="h-8 w-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold text-xs shrink-0">
                          👛
                        </div>
                      ) : (
                        <div className="h-8 w-8 bg-pink-100 text-pink-500 rounded-full flex items-center justify-center font-bold text-xs shrink-0">
                          🎁
                        </div>
                      )}
                    </div>

                    <div className="flex-1">
                      <h4 className={`text-xs font-bold ${notif.read ? "text-slate-700" : "text-slate-900"}`}>
                        {notif.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {notif.body}
                      </p>
                      <span className="text-[10px] text-slate-400 mt-2 block font-medium">
                        {notif.time}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </React.Fragment>
      )}
    </AnimatePresence>
  );
}
