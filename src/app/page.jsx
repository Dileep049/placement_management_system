'use client';

import Link from 'next/link';
import {
  ShieldCheck,
  GraduationCap,
  ArrowRight,
  Building2,
  Sparkles,
  School,
  Award,
  TrendingUp,
  HelpCircle,
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between px-4 py-8 relative overflow-hidden font-sans">
      {/* Background Decorative Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-10 right-1/4 w-[450px] h-[450px] bg-violet-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* College Institutional Navbar */}
      <header className="max-w-6xl mx-auto w-full flex items-center justify-between py-4 px-6 bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-2xl relative z-10 shadow-xl mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30">
            <School className="w-6 h-6" />
          </div>
          <div>
            <div className="font-extrabold text-sm text-white tracking-wide uppercase">
              Training & Placement Cell
            </div>
            <div className="text-[11px] text-indigo-400 font-semibold">
              Campus Placement Portal &bull; Academic Session 2025–2026
            </div>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/80 border border-slate-800 text-xs font-medium text-slate-400">
          <Award className="w-4 h-4 text-amber-400" />
          <span>Official TPO Institutional Portal</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto w-full flex-1 flex flex-col items-center justify-center relative z-10 py-6">
        {/* Title Banner */}
        <div className="text-center max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-300 mb-4 backdrop-blur-md shadow-inner">
            <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
            <span>Central Campus Recruitment Management System</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent mb-4">
            College Placement System
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Welcome to the Training & Placement Cell portal. Please select your institutional login portal below to access your workspace.
          </p>
        </div>

        {/* Two Large College Portal Cards */}
        <div className="grid md:grid-cols-2 gap-8 w-full px-2">
          {/* Card 1: TPO & Admin Portal */}
          <div className="group relative bg-slate-900/70 backdrop-blur-xl border border-slate-800/90 hover:border-indigo-500/50 rounded-3xl p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-500 opacity-90 group-hover:opacity-100 transition-opacity" />

            <div>
              {/* Graphic Illustration */}
              <div className="w-full h-44 rounded-2xl bg-gradient-to-br from-indigo-950/70 via-slate-900 to-slate-950 border border-indigo-500/20 flex flex-col items-center justify-center mb-6 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-300">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent opacity-60" />
                <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 mb-3 shadow-xl shadow-indigo-600/30">
                  <ShieldCheck className="w-9 h-9" />
                </div>
                <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider bg-slate-950/80 px-3 py-1 rounded-full border border-indigo-500/20">
                  TPO & Faculty Portal
                </span>
              </div>

              {/* Title */}
              <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                Placement Admin Portal
              </h2>

              {/* Description */}
              <p className="text-slate-400 text-xs leading-relaxed mb-8">
                For Training & Placement Officers (TPO), Department Heads, and Placement Coordinators to manage student accounts, coordinate company drives, and generate placement reports.
              </p>
            </div>

            {/* Action Button */}
            <Link
              href="/admin/login"
              className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-xs tracking-wide shadow-lg shadow-indigo-600/25 transition-all duration-200 group-hover:gap-3.5"
            >
              <span>Admin / TPO Officer Login</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Card 2: Student Candidate Portal */}
          <div className="group relative bg-slate-900/70 backdrop-blur-xl border border-slate-800/90 hover:border-blue-500/50 rounded-3xl p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 opacity-90 group-hover:opacity-100 transition-opacity" />

            <div>
              {/* Graphic Illustration */}
              <div className="w-full h-44 rounded-2xl bg-gradient-to-br from-blue-950/70 via-slate-900 to-slate-950 border border-blue-500/20 flex flex-col items-center justify-center mb-6 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-300">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent opacity-60" />
                <div className="w-16 h-16 rounded-2xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 mb-3 shadow-xl shadow-blue-600/30">
                  <GraduationCap className="w-9 h-9" />
                </div>
                <span className="text-xs font-bold text-blue-300 uppercase tracking-wider bg-slate-950/80 px-3 py-1 rounded-full border border-blue-500/20">
                  Enrolled Candidates
                </span>
              </div>

              {/* Title */}
              <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                Student Candidate Portal
              </h2>

              {/* Description */}
              <p className="text-slate-400 text-xs leading-relaxed mb-8">
                For enrolled college students to access active campus placement drives, track recruitment applications, take practice assessments, and view TPO notifications.
              </p>
            </div>

            {/* Action Button */}
            <Link
              href="/student/login"
              className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold text-xs tracking-wide shadow-lg shadow-blue-600/25 transition-all duration-200 group-hover:gap-3.5"
            >
              <span>Student Candidate Login</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Institutional Placement Statistics Bar */}
        <div className="mt-12 w-full grid grid-cols-2 md:grid-cols-4 gap-4 px-2">
          <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 text-center">
            <div className="text-xl font-extrabold text-white">100+</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Recruiting Partners</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 text-center">
            <div className="text-xl font-extrabold text-white">92%</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Placement Record</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 text-center">
            <div className="text-xl font-extrabold text-indigo-400">$120K</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Highest Package</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 text-center">
            <div className="text-xl font-extrabold text-blue-400">2026 Batch</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Ongoing Season</div>
          </div>
        </div>
      </main>

      {/* College Institutional Footer */}
      <footer className="max-w-6xl mx-auto w-full text-center text-xs text-slate-500 py-4 border-t border-slate-900 relative z-10 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div>
          College Training & Placement Cell &copy; 2026. All rights reserved.
        </div>
        <div className="flex items-center gap-4 text-slate-400">
          <span>Official TPO Helpdesk: <strong className="text-slate-300">tpo@institution.edu</strong></span>
        </div>
      </footer>
    </div>
  );
}