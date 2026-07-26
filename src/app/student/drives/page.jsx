'use client';

import { useState } from 'react';
import { Briefcase, Building2, DollarSign, CheckCircle2, Clock } from 'lucide-react';

export default function StudentDrivesPage() {
  const [drives] = useState([
    { _id: '1', title: 'Software Engineering Drive 2026', company: 'Google', role: 'SDE-1', eligibility: 'CGPA >= 8.0', package: '$120,000 / year', status: 'Open' },
    { _id: '2', title: 'Graduate Analyst Program', company: 'Goldman Sachs', role: 'Systems Analyst', eligibility: 'CGPA >= 7.5', package: '$95,000 / year', status: 'Open' },
    { _id: '3', title: 'Cloud Solutions Associate', company: 'Amazon AWS', role: 'Solutions Architect', eligibility: 'CS & IT', package: '$110,000 / year', status: 'Open' },
  ]);

  return (
    <div className="space-y-6 font-sans">
      <div className="bg-slate-900/70 backdrop-blur-xl p-6 rounded-2xl border border-slate-800 shadow-xl">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <Briefcase className="w-6 h-6 text-blue-400" />
          <span>Active Campus Placement Drives</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">Explore ongoing recruitment opportunities and submit your application.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {drives.map((d) => (
          <div key={d._id} className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between hover:border-slate-700 transition-colors">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Building2 className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  {d.status}
                </span>
              </div>
              <h3 className="text-base font-bold text-white mb-1">{d.title}</h3>
              <p className="text-xs text-blue-300 font-semibold mb-4">{d.company} &bull; {d.role}</p>

              <div className="space-y-2 text-xs text-slate-400 mb-6">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-slate-500" />
                  <span>Package: <strong className="text-white">{d.package}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-500" />
                  <span>Eligibility: <strong className="text-white">{d.eligibility}</strong></span>
                </div>
              </div>
            </div>

            <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-blue-600/25 transition-all">
              Apply Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}