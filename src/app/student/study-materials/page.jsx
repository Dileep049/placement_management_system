'use client';

import { useState } from 'react';
import { BookOpen, FileText, Download } from 'lucide-react';

export default function StudentStudyMaterialsPage() {
  const [materials] = useState([
    { _id: '1', title: 'Data Structures & Algorithms Master Notes', category: 'Core CS', subject: 'DSA' },
    { _id: '2', title: 'System Design Interview Handbook 2026', category: 'Architecture', subject: 'System Design' },
    { _id: '3', title: 'DBMS SQL & Indexing Cheat Sheet', category: 'Database', subject: 'DBMS' },
    { _id: '4', title: 'Aptitude & Logical Reasoning Workbook', category: 'Aptitude', subject: 'General Aptitude' },
  ]);

  return (
    <div className="space-y-6 font-sans">
      <div className="bg-slate-900/70 backdrop-blur-xl p-6 rounded-2xl border border-slate-800 shadow-xl">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-blue-400" />
          <span>Placement Study Materials</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">Access preparation materials curated by placement coordinators.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {materials.map((mat) => (
          <div key={mat._id} className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between hover:border-slate-700 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white mb-1">{mat.title}</h3>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-blue-300 text-[10px] font-semibold border border-slate-700">{mat.category}</span>
                  <span>&bull; {mat.subject}</span>
                </div>
              </div>
            </div>
            <button className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-blue-400 transition-colors">
              <Download className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
