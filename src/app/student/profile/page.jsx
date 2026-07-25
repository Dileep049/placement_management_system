'use client';

import { useEffect, useState } from 'react';

export default function StudentProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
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
    fetchUser();
  }, []);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Student Profile</h1>
        <p className="text-slate-400 text-sm mt-0.5">Your official campus placement academic details</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center text-3xl font-extrabold">
            {user ? user.name.charAt(0).toUpperCase() : 'S'}
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">{user?.name || 'Loading Name...'}</h2>
            <p className="text-sm text-slate-400">{user?.email || 'Loading Email...'}</p>
            <span className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Verified Student Account
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-800">
          <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
            <span className="text-xs text-slate-400 block font-medium">Roll Number</span>
            <span className="text-base font-semibold text-white font-mono">{user?.rollNo || '21B91A0501'}</span>
          </div>

          <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
            <span className="text-xs text-slate-400 block font-medium">Department / Branch</span>
            <span className="text-base font-semibold text-white">{user?.branch || 'Computer Science & Engineering'}</span>
          </div>

          <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
            <span className="text-xs text-slate-400 block font-medium">Cumulative CGPA</span>
            <span className="text-base font-semibold text-emerald-400">{user?.cgpa || '8.85 / 10'}</span>
          </div>

          <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
            <span className="text-xs text-slate-400 block font-medium">Account Role</span>
            <span className="text-base font-semibold text-white uppercase tracking-wider text-xs">{user?.role || 'student'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}