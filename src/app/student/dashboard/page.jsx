'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function StudentDashboardPage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMe() {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchMe();
  }, []);

  return (
    <div className="space-y-8">
      {/* Student Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-900/40 via-teal-900/30 to-slate-900 border border-emerald-500/20 p-8 rounded-3xl relative overflow-hidden">
        <div className="relative z-10">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            Student Portal
          </span>
          <h1 className="text-3xl font-extrabold text-white tracking-tight mt-3">
            Welcome back, {user ? user.name : 'Student'}!
          </h1>
          <p className="text-slate-300 text-sm mt-2 max-w-xl">
            Track upcoming campus recruitment drives, practice coding challenges, and update your placement resume.
          </p>
        </div>
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link
          href="/student/placement-drives"
          className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-emerald-500/50 transition group"
        >
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-sm font-medium">Eligible Drives</span>
            <span className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:scale-110 transition">🚀</span>
          </div>
          <p className="text-3xl font-bold text-white mt-4">6</p>
          <p className="text-xs text-emerald-400 mt-2">Open for application</p>
        </Link>

        <Link
          href="/student/assessments"
          className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-emerald-500/50 transition group"
        >
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-sm font-medium">Pending Tests</span>
            <span className="p-2.5 rounded-xl bg-teal-500/10 text-teal-400 group-hover:scale-110 transition">📝</span>
          </div>
          <p className="text-3xl font-bold text-white mt-4">2</p>
          <p className="text-xs text-teal-400 mt-2">Aptitude & Coding assessment</p>
        </Link>

        <Link
          href="/student/study-materials"
          className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-emerald-500/50 transition group"
        >
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-sm font-medium">Study Resources</span>
            <span className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 group-hover:scale-110 transition">📚</span>
          </div>
          <p className="text-3xl font-bold text-white mt-4">24</p>
          <p className="text-xs text-blue-400 mt-2">PDF Guides & Roadmaps</p>
        </Link>

        <Link
          href="/student/notifications"
          className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-emerald-500/50 transition group"
        >
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-sm font-medium">Alerts</span>
            <span className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 group-hover:scale-110 transition">🔔</span>
          </div>
          <p className="text-3xl font-bold text-white mt-4">3</p>
          <p className="text-xs text-amber-400 mt-2">Unread announcements</p>
        </Link>
      </div>

      {/* Upcoming Drive Notice */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
        <h2 className="text-xl font-bold text-white">Upcoming Campus Drives</h2>
        <div className="space-y-3">
          <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-white text-base">Google Software Engineering 2026</h3>
              <p className="text-xs text-slate-400 mt-0.5">Package: <span className="text-emerald-400 font-semibold">24.5 LPA</span> • Cutoff: 8.0 CGPA</p>
            </div>
            <Link
              href="/student/placement-drives"
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold transition"
            >
              Apply Now
            </Link>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="font-bold text-white text-base">Microsoft SDE Campus Drive</h3>
              <p className="text-xs text-slate-400 mt-0.5">Package: <span className="text-emerald-400 font-semibold">22.0 LPA</span> • Cutoff: 7.5 CGPA</p>
            </div>
            <Link
              href="/student/placement-drives"
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-xl text-xs font-semibold transition"
            >
              View Drive
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}