'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  GraduationCap,
  Mail,
  Lock,
  ArrowRight,
  AlertCircle,
  Loader2,
  Eye,
  EyeOff,
  School,
  KeyRound,
  Info,
} from 'lucide-react';

export default function HomeLoginPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('admin'); // 'admin' or 'student'
  
  // Admin Form State
  const [adminData, setAdminData] = useState({ email: '', password: '' });
  const [adminRemember, setAdminRemember] = useState(true);
  const [adminShowPassword, setAdminShowPassword] = useState(false);
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState('');

  // Student Form State
  const [studentData, setStudentData] = useState({ email: '', password: '' });
  const [studentRemember, setStudentRemember] = useState(true);
  const [studentShowPassword, setStudentShowPassword] = useState(false);
  const [studentLoading, setStudentLoading] = useState(false);
  const [studentError, setStudentError] = useState('');

  // Admin Login Handler
  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    setAdminError('');

    if (!adminData.email.trim()) {
      setAdminError('Invalid Email');
      return;
    }
    if (!adminData.password) {
      setAdminError('Invalid Password');
      return;
    }

    setAdminLoading(true);

    try {
      const res = await fetch('/api/auth/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: adminData.email.trim(),
          password: adminData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setAdminError(data.message || 'Admin login failed');
        setAdminLoading(false);
        return;
      }

      router.push('/admin/dashboard');
    } catch (err) {
      console.error(err);
      setAdminError('Server connection failed. Please try again.');
      setAdminLoading(false);
    }
  };

  // Student Login Handler
  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    setStudentError('');

    if (!studentData.email.trim()) {
      setStudentError('Invalid Email');
      return;
    }
    if (!studentData.password) {
      setStudentError('Invalid Password');
      return;
    }

    setStudentLoading(true);

    try {
      const res = await fetch('/api/auth/student-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: studentData.email.trim(),
          password: studentData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setStudentError(data.message || 'Student login failed');
        setStudentLoading(false);
        return;
      }

      router.push('/student/dashboard');
    } catch (err) {
      console.error(err);
      setStudentError('Server connection failed. Please try again.');
      setStudentLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between p-4 relative overflow-hidden font-sans">
      {/* Background Campus Image */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <Image
          src="/campus.jpg"
          alt="College Campus"
          fill
          priority
          className="object-cover object-center filter blur-[1px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/90 to-slate-950" />
      </div>

      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none z-0" />

      {/* Header */}
      <div className="max-w-md w-full mx-auto pt-4 relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <School className="w-5 h-5 text-indigo-400" />
          <span className="font-bold text-sm tracking-wide text-white">Placement Portal</span>
        </div>
        <div className="text-xs text-slate-400">Academic Session 2025–2026</div>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-md bg-slate-900/85 backdrop-blur-xl border border-slate-800/90 rounded-3xl overflow-hidden shadow-2xl relative z-10 mx-auto my-6">
        {/* Role Selector Tabs */}
        <div className="grid grid-cols-2 p-1.5 bg-slate-950/80 border-b border-slate-800">
          <button
            type="button"
            onClick={() => setActiveTab('admin')}
            className={`flex items-center justify-center gap-2 py-3 text-xs font-bold rounded-2xl transition-all ${
              activeTab === 'admin'
                ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Admin / TPO</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('student')}
            className={`flex items-center justify-center gap-2 py-3 text-xs font-bold rounded-2xl transition-all ${
              activeTab === 'student'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Student</span>
          </button>
        </div>

        <div className="p-8">
          {/* TAB 1: ADMIN LOGIN */}
          {activeTab === 'admin' && (
            <div>
              <div className="mb-6 text-center">
                <h1 className="text-xl font-extrabold text-white">TPO & Admin Login</h1>
                <p className="text-slate-400 text-xs mt-1">
                  Authenticate using your official college administrator credentials
                </p>
              </div>

              {adminError && (
                <div className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{adminError}</span>
                </div>
              )}

              <form onSubmit={handleAdminSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Official Admin Email ID
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={adminData.email}
                      onChange={(e) => {
                        setAdminData({ ...adminData, email: e.target.value });
                        setAdminError('');
                      }}
                      placeholder="admin@college.edu"
                      className="w-full bg-slate-950/90 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-slate-300">Password</label>
                    <Link
                      href="/forgot-password"
                      className="text-[11px] font-semibold text-indigo-400 hover:underline flex items-center gap-1"
                    >
                      <KeyRound className="w-3 h-3" />
                      <span>Forgot?</span>
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={adminShowPassword ? 'text' : 'password'}
                      value={adminData.password}
                      onChange={(e) => {
                        setAdminData({ ...adminData, password: e.target.value });
                        setAdminError('');
                      }}
                      placeholder="Enter password"
                      className="w-full bg-slate-950/90 border border-slate-800 focus:border-indigo-500 rounded-xl py-3 pl-10 pr-10 text-xs text-white placeholder-slate-500 focus:outline-none transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setAdminShowPassword(!adminShowPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                    >
                      {adminShowPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="adminRemember"
                    checked={adminRemember}
                    onChange={(e) => setAdminRemember(e.target.checked)}
                    className="w-4 h-4 rounded bg-slate-950 border-slate-800 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                  />
                  <label htmlFor="adminRemember" className="text-xs text-slate-400 cursor-pointer select-none">
                    Remember me on this browser
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={adminLoading}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-600/25 transition-all disabled:opacity-50 mt-2"
                >
                  {adminLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Authenticating Admin...</span>
                    </>
                  ) : (
                    <>
                      <span>Login to Admin Page</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-5 text-center text-xs text-slate-400 border-t border-slate-800/80 pt-4">
                Need a new Placement Officer Account?{' '}
                <Link href="/admin/register" className="text-indigo-400 font-semibold hover:underline">
                  Register Officer
                </Link>
              </div>
            </div>
          )}

          {/* TAB 2: STUDENT LOGIN */}
          {activeTab === 'student' && (
            <div>
              <div className="mb-6 text-center">
                <h1 className="text-xl font-extrabold text-white">Student Candidate Login</h1>
                <p className="text-slate-400 text-xs mt-1">
                  Sign in with your TPO-assigned college credentials
                </p>
              </div>

              {studentError && (
                <div className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{studentError}</span>
                </div>
              )}

              <form onSubmit={handleStudentSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    College Student Email ID
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={studentData.email}
                      onChange={(e) => {
                        setStudentData({ ...studentData, email: e.target.value });
                        setStudentError('');
                      }}
                      placeholder="student@college.edu"
                      className="w-full bg-slate-950/90 border border-slate-800 focus:border-blue-500 rounded-xl py-3 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-slate-300">Password</label>
                    <Link
                      href="/forgot-password"
                      className="text-[11px] font-semibold text-blue-400 hover:underline flex items-center gap-1"
                    >
                      <KeyRound className="w-3 h-3" />
                      <span>Forgot?</span>
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={studentShowPassword ? 'text' : 'password'}
                      value={studentData.password}
                      onChange={(e) => {
                        setStudentData({ ...studentData, password: e.target.value });
                        setStudentError('');
                      }}
                      placeholder="Enter password"
                      className="w-full bg-slate-950/90 border border-slate-800 focus:border-blue-500 rounded-xl py-3 pl-10 pr-10 text-xs text-white placeholder-slate-500 focus:outline-none transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setStudentShowPassword(!studentShowPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                    >
                      {studentShowPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="studentRemember"
                    checked={studentRemember}
                    onChange={(e) => setStudentRemember(e.target.checked)}
                    className="w-4 h-4 rounded bg-slate-950 border-slate-800 text-blue-600 focus:ring-blue-500 cursor-pointer"
                  />
                  <label htmlFor="studentRemember" className="text-xs text-slate-400 cursor-pointer select-none">
                    Remember me on this browser
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={studentLoading}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-600/25 transition-all disabled:opacity-50 mt-2"
                >
                  {studentLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Authenticating Student...</span>
                    </>
                  ) : (
                    <>
                      <span>Login to Student Page</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-5 p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-400 flex items-start gap-2">
                <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>
                  Student accounts are created by Placement Admin. Forgot password? Use{' '}
                  <Link href="/forgot-password" className="text-blue-400 font-bold hover:underline">
                    Forgot Password
                  </Link>.
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-[11px] text-slate-500 pb-2 relative z-10">
        College Training & Placement Portal &bull; TPO Cell
      </div>
    </div>
  );
}