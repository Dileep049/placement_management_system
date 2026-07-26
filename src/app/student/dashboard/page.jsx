'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Briefcase,
  Building2,
  BookOpen,
  CheckSquare,
  Bell,
  ArrowUpRight,
  Loader2,
  Sparkles,
  User,
  Calendar,
  CheckCircle2,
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
        <span className="text-sm font-medium">Loading Student Workspace from MongoDB...</span>
      </div>
    );
  }

  const stats = data?.stats || {
    activeDrivesCount: 0,
    totalCompanies: 0,
    studyMaterials: 0,
    availableAssessments: 0,
  };

  const statCards = [
    { title: 'Active Placement Drives', value: stats.activeDrivesCount, icon: Briefcase, color: 'from-blue-500/20 to-cyan-500/10', border: 'border-blue-500/30', href: '/student/drives' },
    { title: 'Recruiting Companies', value: stats.totalCompanies, icon: Building2, color: 'from-purple-500/20 to-indigo-500/10', border: 'border-purple-500/30', href: '/student/companies' },
    { title: 'Study Materials', value: stats.studyMaterials, icon: BookOpen, color: 'from-emerald-500/20 to-teal-500/10', border: 'border-emerald-500/30', href: '/student/study-materials' },
    { title: 'Available Assessments', value: stats.availableAssessments, icon: CheckSquare, color: 'from-amber-500/20 to-orange-500/10', border: 'border-amber-500/30', href: '/student/assessments' },
  ];

  return (
    <div className="space-y-8 font-sans">
      {/* Student Welcome Banner */}
      <div className="relative rounded-2xl bg-gradient-to-r from-blue-950/70 via-slate-900 to-slate-950 p-8 border border-blue-500/20 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold mb-3 border border-blue-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Student Career Hub</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">
              Welcome to Your Placement Dashboard
            </h1>
            <p className="text-slate-400 text-xs md:text-sm mt-1 max-w-xl">
              Track ongoing campus recruitment drives, review study resources, take mock assessments, and update your professional profile.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/student/profile"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-all shadow-lg shadow-blue-600/20"
            >
              <User className="w-4 h-4" />
              <span>View My Profile</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className={`bg-slate-900/70 backdrop-blur-xl border ${card.border} rounded-2xl p-6 transition-all duration-200 hover:scale-[1.02] hover:shadow-xl group relative overflow-hidden`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-40 group-hover:opacity-60 transition-opacity`} />
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-400 mb-1">{card.title}</p>
                  <p className="text-3xl font-extrabold text-white tracking-tight">{card.value}</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-center text-slate-200 group-hover:text-blue-400 transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
              </div>
              <div className="relative z-10 mt-4 flex items-center gap-1 text-[11px] text-blue-400 font-semibold group-hover:underline">
                <span>Explore</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Content Section: Active Drives & Notifications */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Active Drives */}
        <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-white">Upcoming & Open Drives</h3>
              <p className="text-xs text-slate-400">Campus recruitment opportunities</p>
            </div>
            <Link
              href="/student/drives"
              className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {data?.activeDrives && data.activeDrives.length > 0 ? (
            <div className="space-y-3">
              {data.activeDrives.map((drive) => (
                <div
                  key={drive._id}
                  className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xs">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-white text-xs">{drive.title}</div>
                      <div className="text-[11px] text-slate-400">{drive.company} &bull; {drive.role || 'Software Engineer'}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      Open
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center text-xs text-slate-500">
              No open placement drives currently listed. Check back soon!
            </div>
          )}
        </div>

        {/* System Notifications */}
        <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-white">Latest Notifications</h3>
              <p className="text-xs text-slate-400">Important placement updates</p>
            </div>
            <Link
              href="/student/notifications"
              className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1"
            >
              <span>See Notifications</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {data?.notifications && data.notifications.length > 0 ? (
            <div className="space-y-3">
              {data.notifications.map((notif) => (
                <div
                  key={notif._id}
                  className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start gap-3"
                >
                  <Bell className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-white">{notif.title}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{notif.message}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-white">Welcome to Placement Portal!</div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  Your student account has been created by the placement coordinator. Complete your profile and resume details to start applying.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}