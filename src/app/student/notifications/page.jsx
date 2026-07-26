'use client';

import { useState } from 'react';
import { Bell, CheckCircle2 } from 'lucide-react';

export default function StudentNotificationsPage() {
  const [notifications] = useState([
    { _id: '1', title: 'Welcome to Placement Portal', message: 'Your student account has been created by the Admin. Explore available drives and resources.', time: 'Just now' },
    { _id: '2', title: 'Google Software Engineering Drive Announced', message: 'Applications for Google SDE-1 drive are now open. Check Placement Drives tab.', time: '2 hours ago' },
  ]);

  return (
    <div className="max-w-3xl mx-auto space-y-6 font-sans">
      <div className="bg-slate-900/70 backdrop-blur-xl p-6 rounded-2xl border border-slate-800 shadow-xl">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <Bell className="w-6 h-6 text-blue-400" />
          <span>Placement Notifications</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">Real-time announcements from placement coordinators and system alerts.</p>
      </div>

      <div className="space-y-4">
        {notifications.map((n) => (
          <div key={n._id} className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-5 shadow-xl flex items-start gap-4 hover:border-slate-700 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
              <Bell className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-white">{n.title}</h3>
                <span className="text-[10px] text-slate-500">{n.time}</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">{n.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}