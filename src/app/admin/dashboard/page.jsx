'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Users,
  Briefcase,
  Building2,
  BookOpen,
  CheckSquare,
  FileText,
  UserPlus,
  PlusCircle,
  ArrowUpRight,
  Loader2,
  Sparkles,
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
        <span className="text-sm font-medium">Loading MongoDB Live Metrics...</span>
      </div>
    );
  }

  const stats = data?.stats || {
    totalStudents: 0,
    totalDrives: 0,
    totalCompanies: 0,
    totalMaterials: 0,
    totalAssessments: 0,
    totalReports: 0,
  };

  const statCards = [
    { title: 'Total Registered Students', value: stats.totalStudents, icon: Users, color: 'from-blue-500/20 to-indigo-500/10', border: 'border-blue-500/30', href: '/admin/students' },
    { title: 'Placement Drives', value: stats.totalDrives, icon: Briefcase, color: 'from-emerald-500/20 to-teal-500/10', border: 'border-emerald-500/30', href: '/admin/drives' },
    { title: 'Partner Companies', value: stats.totalCompanies, icon: Building2, color: 'from-amber-500/20 to-orange-500/10', border: 'border-amber-500/30', href: '/admin/companies' },
    { title: 'Study Materials', value: stats.totalMaterials, icon: BookOpen, color: 'from-purple-500/20 to-violet-500/10', border: 'border-purple-500/30', href: '/admin/study-materials' },
    { title: 'Assessments', value: stats.totalAssessments, icon: CheckSquare, color: 'from-cyan-500/20 to-blue-500/10', border: 'border-cyan-500/30', href: '/admin/tests' },
    { title: 'Generated Reports', value: stats.totalReports, icon: FileText, color: 'from-pink-500/20 to-rose-500/10', border: 'border-pink-500/30', href: '/admin/reports' },
  ];

  return (
    <div className="space-y-8 font-sans">
      {/* Welcome Banner */}
      <div className="relative rounded-2xl bg-gradient-to-r from-indigo-900/60 via-slate-900 to-slate-950 p-8 border border-indigo-500/20 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-3 border border-indigo-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Placement Portal Dashboard</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">
              Administrator Command Center
            </h1>
            <p className="text-slate-400 text-xs md:text-sm mt-1 max-w-xl">
              Monitor live placement metrics, manage student accounts, coordinate drive schedules, and generate analytical reports from MongoDB Atlas.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin/students"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-all shadow-lg shadow-indigo-600/20"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add Student</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Grid of Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
                <div className="w-12 h-12 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-center text-slate-200 group-hover:text-indigo-400 transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
              </div>
              <div className="relative z-10 mt-4 flex items-center gap-1 text-[11px] text-indigo-400 font-semibold group-hover:underline">
                <span>View Details</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Two Column Section for Recent Data */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Students Table */}
        <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-white">Recently Enrolled Students</h3>
              <p className="text-xs text-slate-400">Created by Placement Admin</p>
            </div>
            <Link
              href="/admin/students"
              className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
            >
              <span>Manage All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {data?.recentStudents && data.recentStudents.length > 0 ? (
            <div className="space-y-3">
              {data.recentStudents.map((st) => (
                <div
                  key={st._id}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 font-bold text-xs">
                      {st.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">{st.name}</p>
                      <p className="text-[11px] text-slate-400">{st.department} &bull; {st.rollNo}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-slate-300">
                    {st.year || 'Student'}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center text-xs text-slate-500">
              No students added yet. Click "Add Student" to create accounts.
            </div>
          )}
        </div>

        {/* Quick Actions & System Info */}
        <div className="space-y-6">
          <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h3 className="text-base font-bold text-white mb-4">Quick Management Actions</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link
                href="/admin/students"
                className="flex items-center gap-3 p-4 rounded-xl bg-indigo-600/10 border border-indigo-500/20 hover:border-indigo-500/40 text-indigo-300 transition-all hover:scale-[1.01]"
              >
                <UserPlus className="w-5 h-5 text-indigo-400" />
                <div>
                  <div className="text-xs font-bold text-white">Create Student</div>
                  <div className="text-[10px] text-slate-400">Add new student credentials</div>
                </div>
              </Link>
              <Link
                href="/admin/drives"
                className="flex items-center gap-3 p-4 rounded-xl bg-emerald-600/10 border border-emerald-500/20 hover:border-emerald-500/40 text-emerald-300 transition-all hover:scale-[1.01]"
              >
                <PlusCircle className="w-5 h-5 text-emerald-400" />
                <div>
                  <div className="text-xs font-bold text-white">New Placement Drive</div>
                  <div className="text-[10px] text-slate-400">Schedule recruitment drive</div>
                </div>
              </Link>
            </div>
          </div>

          <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h3 className="text-base font-bold text-white mb-2">Database Connection Status</h3>
            <p className="text-xs text-slate-400 mb-4">Connected securely to MongoDB Atlas instance with HTTP-Only Cookie Session protection.</p>
            <div className="flex items-center justify-between p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-xs">
              <span className="text-slate-300">MongoDB Atlas Database</span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                Connected
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}