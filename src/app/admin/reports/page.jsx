'use client';

import { useState } from 'react';
import { BarChart3, Download, PieChart, TrendingUp, Calendar } from 'lucide-react';

export default function AdminReportsPage() {
  const [reports] = useState([
    { _id: '1', title: 'Annual Placement Summary 2025-2026', category: 'Placement Statistics', generatedBy: 'System Admin', period: '2025-2026 Academic Year' },
    { _id: '2', title: 'Department Wise Offer Distribution', category: 'Student Performance', generatedBy: 'System Admin', period: 'Current Batch' },
  ]);

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/70 backdrop-blur-xl p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-indigo-400" />
            <span>Placement Analytics & Reports</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">Export recruitment statistics, salary distributions, and department metrics.</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-indigo-600/25 transition-all">
          <Download className="w-4 h-4" />
          <span>Export Analytics</span>
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {reports.map((rep) => (
          <div key={rep._id} className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <TrendingUp className="w-5 h-5" />
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-indigo-300 text-[10px] font-semibold border border-slate-700">
                {rep.category}
              </span>
            </div>
            <h3 className="text-sm font-bold text-white">{rep.title}</h3>
            <p className="text-xs text-slate-400">Period: {rep.period}</p>
            <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-indigo-300 rounded-xl font-semibold text-xs transition-colors flex items-center justify-center gap-2">
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF Report</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}