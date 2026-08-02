'use client';

import { useState, useEffect } from 'react';
import {
  Bell,
  CheckCircle2,
  Loader2,
  Clock,
  Briefcase,
  FileText,
  BookOpen,
  Code,
  Check,
} from 'lucide-react';

export default function StudentNotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      const res = await fetch('/api/student/notifications');
      const data = await res.json();
      if (data.success) setNotifications(data.notifications || []);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleMarkAllRead = async () => {
    try {
      const res = await fetch('/api/student/notifications', { method: 'PATCH' });
      const data = await res.json();
      if (data.success) fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6 font-sans max-w-4xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800 backdrop-blur-xl shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
            <Bell className="w-4 h-4" />
            <span>TPO Announcement & Notification Feed</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">Notifications Center</h1>
          <p className="text-xs text-slate-400 mt-0.5">Stay updated on placement drives, resume evaluations, new study materials, and application status changes</p>
        </div>

        <button
          onClick={handleMarkAllRead}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition"
        >
          <Check className="w-4 h-4 text-emerald-400" />
          <span>Mark All Read</span>
        </button>
      </div>

      {/* Notifications List */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
          <span className="text-xs font-semibold">Fetching Notifications...</span>
        </div>
      ) : notifications.length === 0 ? (
        <div className="p-12 text-center text-slate-500 text-xs bg-slate-900/50 rounded-2xl border border-slate-800">
          No notifications yet.
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((notif) => (
            <div
              key={notif._id}
              className={`p-4 rounded-2xl border transition-all ${
                notif.isRead
                  ? 'bg-slate-900/50 border-slate-800 text-slate-400'
                  : 'bg-slate-900/90 border-amber-500/30 text-slate-200 shadow-lg'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="font-bold text-white text-sm">{notif.title}</div>
                  <p className="text-xs leading-relaxed">{notif.message}</p>
                </div>
                <span className="text-[10px] text-slate-500 shrink-0">{new Date(notif.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}