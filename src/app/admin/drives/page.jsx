'use client';

import { useState, useEffect } from 'react';
import { Briefcase, Plus, Calendar, Building2, DollarSign, Users, CheckCircle, Clock, Loader2 } from 'lucide-react';

export default function AdminDrivesPage() {
  const [drives, setDrives] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch drives from DB or fallback mock if initial
    setDrives([
      { _id: '1', title: 'Software Engineering Drive 2026', company: 'Google', role: 'SDE-1', eligibility: 'CGPA >= 8.0', salaryPackage: '$120,000 / year', status: 'Open', applicantsCount: 42 },
      { _id: '2', title: 'Graduate Analyst Program', company: 'Goldman Sachs', role: 'Systems Analyst', eligibility: 'CGPA >= 7.5', salaryPackage: '$95,000 / year', status: 'Open', applicantsCount: 28 },
      { _id: '3', title: 'Backend Developer Recruitment', company: 'Amazon', role: 'Software Engineer', eligibility: 'CS & IT Branches', salaryPackage: '$110,000 / year', status: 'Closed', applicantsCount: 65 },
    ]);
    setLoading(false);
  }, []);

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/70 backdrop-blur-xl p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-indigo-400" />
            <span>Placement Drives Management</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">Schedule and monitor campus recruitment drives from MongoDB.</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-indigo-600/25 transition-all">
          <Plus className="w-4 h-4" />
          <span>Create New Drive</span>
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-12 text-slate-400">
          <Loader2 className="w-6 h-6 animate-spin text-indigo-500" />
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {drives.map((d) => (
            <div key={d._id} className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between hover:border-slate-700 transition-colors">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${d.status === 'Open' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-slate-800 text-slate-400 border-slate-700'}`}>
                    {d.status}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white mb-1">{d.title}</h3>
                <p className="text-xs text-indigo-300 font-semibold mb-4">{d.company} &bull; {d.role}</p>

                <div className="space-y-2 text-xs text-slate-400 mb-6">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-slate-500" />
                    <span>Package: <strong className="text-white">{d.salaryPackage}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-slate-500" />
                    <span>Criteria: <strong className="text-white">{d.eligibility}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-slate-500" />
                    <span>Applicants: <strong className="text-white">{d.applicantsCount} Students</strong></span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-500">Target: 2026 Batch</span>
                <button className="text-indigo-400 font-semibold hover:underline">Manage Applicants &rarr;</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}