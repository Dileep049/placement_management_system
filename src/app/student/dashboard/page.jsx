'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  Briefcase,
  Building2,
  Code,
  FileText,
  Bookmark,
  Bell,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Loader2,
  Sparkles,
  BookOpen,
  User,
  ShieldCheck,
} from 'lucide-react';

export default function StudentDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/student/dashboard')
      .then((res) => res.json())
      .then((resData) => {
        if (resData.success) {
          setData(resData);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
        <span className="text-sm font-medium">Loading Candidate Workspace...</span>
      </div>
    );
  }

  const student = data?.student || {};
  const stats = data?.stats || {
    upcomingDrivesCount: 0,
    appliedCount: 0,
    codingScore: 0,
    resumeStatus: 'Pending Upload',
    bookmarksCount: 0,
    profileCompletion: 75,
  };

  const statCards = [
    { title: 'Upcoming Drives', value: stats.upcomingDrivesCount, icon: Briefcase, color: 'from-blue-500/20 to-cyan-500/10', border: 'border-blue-500/30', href: '/student/drives' },
    { title: 'Applied Companies', value: stats.appliedCount, icon: Building2, color: 'from-emerald-500/20 to-teal-500/10', border: 'border-emerald-500/30', href: '/student/drives' },
    { title: 'Coding Score', value: `${stats.codingScore} pts`, icon: Code, color: 'from-purple-500/20 to-violet-500/10', border: 'border-purple-500/30', href: '/student/coding' },
    { title: 'Resume Status', value: stats.resumeStatus, icon: FileText, color: 'from-rose-500/20 to-pink-500/10', border: 'border-rose-500/30', href: '/student/resume' },
    { title: 'Saved Bookmarks', value: stats.bookmarksCount, icon: Bookmark, color: 'from-amber-500/20 to-orange-500/10', border: 'border-amber-500/30', href: '/student/bookmarks' },
  ];

  return (
    <div className="space-y-8 font-sans">
      {/* Welcome Hero Banner */}
      <div className="relative rounded-2xl bg-gradient-to-r from-blue-950 via-slate-900 to-slate-950 p-8 border border-blue-500/20 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold mb-3 border border-blue-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Candidate Portal</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">
              Welcome back, {student.name || 'Candidate'}!
            </h1>
            <p className="text-slate-400 text-xs md:text-sm mt-1 max-w-xl">
              Track active campus recruitment drives, review TPO notifications, practice coding assessments, and optimize your resume for upcoming interview drives.
            </p>

            {/* Profile Completion Bar */}
            <div className="mt-4 max-w-md bg-slate-950/80 p-3 rounded-xl border border-slate-800 space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 font-semibold">Profile Completion Status</span>
                <span className="text-blue-400 font-bold">{stats.profileCompletion}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full transition-all duration-500" style={{ width: `${stats.profileCompletion}%` }} />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/student/drives"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all shadow-lg shadow-blue-600/20"
            >
              <Briefcase className="w-4 h-4" />
              <span>View Active Drives</span>
            </Link>
            <Link
              href="/student/resume"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>Upload Resume</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className={`p-5 rounded-2xl bg-gradient-to-br ${card.color} bg-slate-900/80 backdrop-blur-xl border ${card.border} hover:border-blue-400/50 transition-all duration-300 shadow-lg group flex flex-col justify-between`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">{card.title}</span>
                <div className="p-2 rounded-xl bg-slate-950/70 border border-slate-800 text-blue-400 group-hover:scale-110 transition-transform">
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-xl font-extrabold text-white tracking-tight truncate">{card.value}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-blue-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Widgets Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Upcoming Placement Drives */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-blue-400" />
                <span>Upcoming Placement Drives</span>
              </h3>
              <Link href="/student/drives" className="text-xs text-blue-400 hover:underline font-semibold">
                Explore All
              </Link>
            </div>

            <div className="space-y-3">
              {data?.upcomingDrives && data.upcomingDrives.length > 0 ? (
                data.upcomingDrives.map((drive) => (
                  <div
                    key={drive._id}
                    className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between gap-4 hover:border-blue-500/30 transition"
                  >
                    <div>
                      <div className="font-bold text-white text-xs">{drive.companyName || drive.company}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {drive.jobRole || drive.role} &bull; CTC: <span className="text-emerald-400 font-semibold">{drive.package}</span>
                      </div>
                    </div>
                    <Link
                      href="/student/drives"
                      className="px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white text-xs font-semibold transition shrink-0"
                    >
                      Apply Now
                    </Link>
                  </div>
                ))
              ) : (
                <div className="text-xs text-slate-500 py-6 text-center">No active upcoming drives currently posted</div>
              )}
            </div>
          </div>

          {/* Applied Drives Status List */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Building2 className="w-4 h-4 text-emerald-400" />
                <span>My Applications Track</span>
              </h3>
              <span className="text-xs text-slate-400">{stats.appliedCount} Applications</span>
            </div>

            <div className="space-y-3">
              {data?.appliedApplications && data.appliedApplications.length > 0 ? (
                data.appliedApplications.map((app) => (
                  <div
                    key={app._id}
                    className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-semibold text-white">{app.companyName}</div>
                      <div className="text-[10px] text-slate-400">{app.jobRole}</div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                        app.status === 'Selected'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : app.status === 'Shortlisted'
                          ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                          : app.status === 'Rejected'
                          ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                          : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                      }`}
                    >
                      {app.status}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-xs text-slate-500 py-6 text-center">You have not applied to any recruitment drives yet</div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Notifications & Materials */}
        <div className="space-y-6">
          {/* Notifications */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Bell className="w-4 h-4 text-amber-400" />
                <span>TPO Announcements</span>
              </h3>
              <Link href="/student/notifications" className="text-xs text-blue-400 hover:underline font-semibold">
                View All
              </Link>
            </div>

            <div className="space-y-3 max-h-64 overflow-y-auto">
              {data?.notifications && data.notifications.length > 0 ? (
                data.notifications.map((notif) => (
                  <div key={notif._id} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1 text-xs">
                    <div className="font-bold text-white">{notif.title}</div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{notif.message}</p>
                  </div>
                ))
              ) : (
                <div className="text-xs text-slate-500 py-6 text-center">No new notifications from Placement Officer</div>
              )}
            </div>
          </div>

          {/* Study Materials */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-purple-400" />
                <span>Latest Study Material</span>
              </h3>
              <Link href="/student/study-materials" className="text-xs text-blue-400 hover:underline font-semibold">
                All Materials
              </Link>
            </div>

            <div className="space-y-2.5">
              {data?.materials && data.materials.length > 0 ? (
                data.materials.map((m) => (
                  <div key={m._id} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-white">{m.title}</div>
                      <div className="text-[10px] text-purple-400">{m.category} &bull; {m.type}</div>
                    </div>
                    <a href={m.fileUrl || '#'} target="_blank" rel="noreferrer" className="text-xs text-blue-400 hover:underline font-semibold">
                      Open
                    </a>
                  </div>
                ))
              ) : (
                <div className="text-xs text-slate-500 py-4 text-center">No study materials uploaded yet</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}