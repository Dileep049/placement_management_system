'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Users,
  Briefcase,
  Building2,
  BookOpen,
  Code,
  FileText,
  UserCheck,
  UserPlus,
  PlusCircle,
  ArrowUpRight,
  Loader2,
  Sparkles,
  TrendingUp,
  FileSearch,
  CheckCircle2,
  Clock,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/dashboard')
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
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="text-sm font-medium">Loading Live Placement Dashboard...</span>
      </div>
    );
  }

  const stats = data?.stats || {
    totalStudents: 0,
    totalCompanies: 0,
    totalDrives: 0,
    totalMaterials: 0,
    totalCodingChallenges: 0,
    pendingResumeReviews: 0,
    selectedStudents: 0,
  };

  const statCards = [
    { title: 'Total Students', value: stats.totalStudents, icon: Users, color: 'from-blue-500/20 to-indigo-500/10', border: 'border-blue-500/30', href: '/admin/students' },
    { title: 'Total Companies', value: stats.totalCompanies, icon: Building2, color: 'from-amber-500/20 to-orange-500/10', border: 'border-amber-500/30', href: '/admin/companies' },
    { title: 'Placement Drives', value: stats.totalDrives, icon: Briefcase, color: 'from-emerald-500/20 to-teal-500/10', border: 'border-emerald-500/30', href: '/admin/drives' },
    { title: 'Study Materials', value: stats.totalMaterials, icon: BookOpen, color: 'from-purple-500/20 to-violet-500/10', border: 'border-purple-500/30', href: '/admin/study-materials' },
    { title: 'Coding Problems', value: stats.totalCodingChallenges, icon: Code, color: 'from-cyan-500/20 to-blue-500/10', border: 'border-cyan-500/30', href: '/admin/coding' },
    { title: 'Pending Resumes', value: stats.pendingResumeReviews, icon: FileSearch, color: 'from-rose-500/20 to-pink-500/10', border: 'border-rose-500/30', href: '/admin/resume' },
    { title: 'Selected Candidates', value: stats.selectedStudents, icon: UserCheck, color: 'from-teal-500/20 to-green-500/10', border: 'border-teal-500/30', href: '/admin/students' },
  ];

  const monthlyData = data?.monthlyRegistrations || [
    { month: 'Jan', count: 12 },
    { month: 'Feb', count: 24 },
    { month: 'Mar', count: 35 },
    { month: 'Apr', count: 28 },
    { month: 'May', count: 42 },
    { month: 'Jun', count: 50 },
  ];

  const placementStats = data?.placementStats || [
    { name: 'Selected / Placed', count: stats.selectedStudents || 45, color: '#10B981' },
    { name: 'In Recruitment Process', count: 30, color: '#6366F1' },
    { name: 'Unplaced Candidates', count: 25, color: '#EF4444' },
  ];

  const companyVisits = data?.companyVisits || [
    { month: 'Jan', visits: 4 },
    { month: 'Feb', visits: 8 },
    { month: 'Mar', visits: 14 },
    { month: 'Apr', visits: 10 },
    { month: 'May', visits: 18 },
    { month: 'Jun', visits: 22 },
  ];

  const maxReg = Math.max(...monthlyData.map((d) => d.count), 1);
  const maxVisits = Math.max(...companyVisits.map((d) => d.visits), 1);

  return (
    <div className="space-y-8 font-sans">
      {/* Welcome Hero Banner */}
      <div className="relative rounded-2xl bg-gradient-to-r from-indigo-900/60 via-slate-900 to-slate-950 p-8 border border-indigo-500/20 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-3 border border-indigo-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Placement Officer Control Center</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">
              Placement Admin Dashboard
            </h1>
            <p className="text-slate-400 text-xs md:text-sm mt-1 max-w-xl">
              Monitor live candidate registrations, coordinate ongoing placement drives, review resumes, and generate institutional recruitment reports.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/admin/students"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-all shadow-lg shadow-indigo-600/20"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add Student</span>
            </Link>
            <Link
              href="/admin/drives"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create Drive</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Grid of 7 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className={`p-5 rounded-2xl bg-gradient-to-br ${card.color} bg-slate-900/80 backdrop-blur-xl border ${card.border} hover:border-indigo-400/50 transition-all duration-300 shadow-lg group flex flex-col justify-between`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">{card.title}</span>
                <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-indigo-400 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-2xl font-extrabold text-white tracking-tight">{card.value}</span>
                <span className="text-[11px] text-indigo-400 font-semibold inline-flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                  View <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Analytics Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart 1: Monthly Registrations */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-xl shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-indigo-400" />
                  <span>Monthly Registrations</span>
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">New candidate onboarding trend</p>
              </div>
              <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20">
                2026 Batch
              </span>
            </div>

            <div className="h-44 flex items-end justify-between gap-2 pt-6 pb-2 border-b border-slate-800">
              {monthlyData.map((item) => {
                const heightPct = Math.round((item.count / maxReg) * 100);
                return (
                  <div key={item.month} className="flex-1 flex flex-col items-center gap-2 group relative">
                    <div className="text-[10px] font-semibold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity absolute -top-5">
                      {item.count}
                    </div>
                    <div className="w-full bg-slate-800/80 rounded-t-lg h-32 flex items-end overflow-hidden p-0.5">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className="w-full bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t transition-all duration-500 group-hover:from-indigo-500 group-hover:to-cyan-400"
                      />
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium">{item.month}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
            <span>Total Enrolled: <strong className="text-white">{stats.totalStudents}</strong></span>
            <span className="text-indigo-400 font-semibold">+18% this month</span>
          </div>
        </div>

        {/* Chart 2: Placement Statistics */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-xl shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Placement Statistics</span>
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Candidate outcome distribution</p>
              </div>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                Live Status
              </span>
            </div>

            <div className="space-y-4 pt-2">
              {placementStats.map((stat) => {
                const total = placementStats.reduce((acc, curr) => acc + curr.count, 0) || 1;
                const pct = Math.round((stat.count / total) * 100);
                return (
                  <div key={stat.name} className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-300 font-medium">{stat.name}</span>
                      <span className="text-slate-400 font-bold">{stat.count} ({pct}%)</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${pct}%`, backgroundColor: stat.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-400">Target Placement Rate</span>
            <span className="text-emerald-400 font-bold">95% Goal</span>
          </div>
        </div>

        {/* Chart 3: Company Drives Trend */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-xl shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-amber-400" />
                  <span>Company Campus Visits</span>
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Corporate recruitment engagement</p>
              </div>
              <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                Visits
              </span>
            </div>

            <div className="h-44 flex items-end justify-between gap-2 pt-6 pb-2 border-b border-slate-800">
              {companyVisits.map((item) => {
                const heightPct = Math.round((item.visits / maxVisits) * 100);
                return (
                  <div key={item.month} className="flex-1 flex flex-col items-center gap-2 group relative">
                    <div className="text-[10px] font-semibold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity absolute -top-5">
                      {item.visits}
                    </div>
                    <div className="w-full bg-slate-800/80 rounded-t-lg h-32 flex items-end overflow-hidden p-0.5">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className="w-full bg-gradient-to-t from-amber-600 to-amber-400 rounded-t transition-all duration-500 group-hover:from-amber-500 group-hover:to-orange-400"
                      />
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium">{item.month}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
            <span>Total Partners: <strong className="text-white">{stats.totalCompanies}</strong></span>
            <span className="text-amber-400 font-semibold">Active Drives</span>
          </div>
        </div>
      </div>

      {/* Recent Activity Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Students */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-xl shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-400" />
              <span>Recently Registered Candidates</span>
            </h3>
            <Link href="/admin/students" className="text-xs text-indigo-400 hover:underline font-semibold">
              View All
            </Link>
          </div>

          <div className="space-y-3">
            {data?.recentStudents && data.recentStudents.length > 0 ? (
              data.recentStudents.map((s) => (
                <div
                  key={s._id}
                  className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center font-bold text-blue-400">
                      {s.name?.charAt(0).toUpperCase() || 'S'}
                    </div>
                    <div>
                      <div className="font-semibold text-white">{s.name}</div>
                      <div className="text-[10px] text-slate-400">{s.email} &bull; {s.department || s.branch || 'CSE'}</div>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-medium">
                    {s.year || '2026 Batch'}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-xs text-slate-500 py-6 text-center">No recent students registered yet</div>
            )}
          </div>
        </div>

        {/* Recent Drives */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800/80 backdrop-blur-xl shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-emerald-400" />
              <span>Active Placement Drives</span>
            </h3>
            <Link href="/admin/drives" className="text-xs text-indigo-400 hover:underline font-semibold">
              View All
            </Link>
          </div>

          <div className="space-y-3">
            {data?.recentDrives && data.recentDrives.length > 0 ? (
              data.recentDrives.map((d) => (
                <div
                  key={d._id}
                  className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-semibold text-white">{d.companyName || d.company}</div>
                    <div className="text-[10px] text-slate-400">{d.jobRole || d.role} &bull; CTC: {d.package || '8 LPA'}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                    {d.status || 'Active'}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-xs text-slate-500 py-6 text-center">No active drives posted yet</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}