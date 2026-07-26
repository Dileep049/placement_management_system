'use client';

import { useState } from 'react';
import { FileCheck, CheckCircle2, Clock, XCircle, Search } from 'lucide-react';

export default function AdminResumeReviewPage() {
  const [reviews] = useState([
    { _id: '1', studentName: 'Alex Morgan', rollNo: '2026-CS-042', resumeUrl: '#', status: 'Pending', submittedAt: 'Today' },
    { _id: '2', studentName: 'Samantha Reed', rollNo: '2026-IT-018', resumeUrl: '#', status: 'Reviewed', score: 88, feedback: 'Strong projects section, good formatting.' },
  ]);

  return (
    <div className="space-y-6 font-sans">
      <div className="bg-slate-900/70 backdrop-blur-xl p-6 rounded-2xl border border-slate-800 shadow-xl">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <FileCheck className="w-6 h-6 text-indigo-400" />
          <span>Student Resume Review Queue</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">Review student uploaded resumes, evaluate scores, and provide feedback.</p>
      </div>

      <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <table className="w-full text-left text-xs text-slate-300">
          <thead className="bg-slate-950/80 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
            <tr>
              <th className="px-6 py-4">Student</th>
              <th className="px-6 py-4">Roll Number</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {reviews.map((rev) => (
              <tr key={rev._id} className="hover:bg-slate-800/40 transition-colors">
                <td className="px-6 py-4 font-bold text-white">{rev.studentName}</td>
                <td className="px-6 py-4 font-mono">{rev.rollNo}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${rev.status === 'Reviewed' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border-amber-500/30'}`}>
                    {rev.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold text-[11px]">
                    Review Resume
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}