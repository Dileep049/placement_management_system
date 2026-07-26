'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  GraduationCap,
  ArrowRight,
  School,
  Award,
  Sparkles,
  MapPin,
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between px-4 py-6 relative overflow-hidden font-sans">
      {/* Background Campus Image with Gradient Overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <Image
          src="/campus.jpg"
          alt="College Campus"
          fill
          priority
          className="object-cover object-center filter blur-[2px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/90 to-slate-950" />
      </div>

      {/* Decorative Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="absolute bottom-10 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* College Institutional Header Bar */}
      <header className="max-w-6xl mx-auto w-full flex items-center justify-between py-4 px-6 bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 rounded-2xl relative z-10 shadow-2xl mb-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/30 shrink-0 overflow-hidden border border-indigo-400/30">
            <School className="w-6 h-6" />
          </div>
          <div>
            <div className="font-extrabold text-sm text-white tracking-wide uppercase">
              Department of Training & Placement
            </div>
            <div className="text-[11px] text-indigo-400 font-semibold flex items-center gap-1.5 mt-0.5">
              <MapPin className="w-3 h-3 text-indigo-400" />
              <span>Campus Placement Portal &bull; Academic Session 2025–2026</span>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/90 border border-slate-800 text-xs font-semibold text-slate-300">
          <Award className="w-4 h-4 text-amber-400" />
          <span>Official College Campus Portal</span>
        </div>
      </header>

      {/* Hero Campus Banner Card */}
      <div className="max-w-6xl mx-auto w-full relative z-10 mb-8 rounded-3xl overflow-hidden border border-slate-800/80 shadow-2xl group">
        <div className="relative h-48 sm:h-64 w-full">
          <Image
            src="/campus.jpg"
            alt="College Main Campus Building"
            fill
            priority
            className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/40 flex items-center p-6 sm:p-10">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-3 border border-indigo-500/30 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                <span>Central Campus Placement Drive 2026</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Welcome to Our College Placement Portal
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm mt-2 leading-relaxed hidden sm:block">
                Streamlining recruitment drives, candidate evaluations, and career opportunities for all academic departments across our campus.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area: Two Large Portal Cards */}
      <main className="max-w-5xl mx-auto w-full flex-1 flex flex-col items-center justify-center relative z-10 py-2">
        <div className="grid md:grid-cols-2 gap-8 w-full px-2">
          {/* Card 1: TPO & Admin Portal */}
          <div className="group relative bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 hover:border-indigo-500/50 rounded-3xl p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-500 opacity-90 group-hover:opacity-100 transition-opacity" />

            <div>
              {/* Card Banner Image Header */}
              <div className="w-full h-40 rounded-2xl relative overflow-hidden mb-6 border border-indigo-500/20 shadow-md">
                <Image
                  src="/campus.jpg"
                  alt="Admin Campus Control"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent flex items-end p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600/90 backdrop-blur-md flex items-center justify-center text-white shadow-lg border border-indigo-400/40">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-white uppercase tracking-wider bg-slate-950/80 px-3 py-1 rounded-full border border-indigo-500/30">
                      TPO Officer Portal
                    </span>
                  </div>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                Placement Admin Portal
              </h2>

              {/* Description */}
              <p className="text-slate-400 text-xs leading-relaxed mb-8">
                For Training & Placement Officers (TPO), Department Heads, and Faculty Coordinators to manage student accounts, coordinate company drives, and generate placement reports.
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
          <div className="group relative bg-slate-900/80 backdrop-blur-xl border border-slate-800/90 hover:border-blue-500/50 rounded-3xl p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 opacity-90 group-hover:opacity-100 transition-opacity" />

            <div>
              {/* Card Banner Image Header */}
              <div className="w-full h-40 rounded-2xl relative overflow-hidden mb-6 border border-blue-500/20 shadow-md">
                <Image
                  src="/campus.jpg"
                  alt="Student Campus Workspace"
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent flex items-end p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-600/90 backdrop-blur-md flex items-center justify-center text-white shadow-lg border border-blue-400/40">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-white uppercase tracking-wider bg-slate-950/80 px-3 py-1 rounded-full border border-blue-500/30">
                      Enrolled Candidates
                    </span>
                  </div>
                </div>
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
      </main>

      {/* Institutional Placement Statistics Bar */}
      <div className="max-w-5xl mx-auto w-full grid grid-cols-2 md:grid-cols-4 gap-4 px-2 my-6 relative z-10">
        <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-md text-center">
          <div className="text-xl font-extrabold text-white">100+</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Recruiting Partners</div>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-md text-center">
          <div className="text-xl font-extrabold text-white">92%</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Placement Record</div>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-md text-center">
          <div className="text-xl font-extrabold text-indigo-400">$120K</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Highest Package</div>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-md text-center">
          <div className="text-xl font-extrabold text-blue-400">2026 Batch</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Ongoing Season</div>
        </div>
      </div>

      {/* Footer */}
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