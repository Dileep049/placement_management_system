'use client';

const studentMaterials = [
  { id: 1, title: 'Data Structures & Algorithms Cheat Sheet 2026', type: 'PDF Guide', category: 'DSA' },
  { id: 2, title: 'System Design Interview Handbook (HLD & LLD)', type: 'E-Book', category: 'System Design' },
  { id: 3, title: 'Top 100 SQL Interview Questions & Solutions', type: 'Cheatsheet', category: 'DBMS & SQL' },
  { id: 4, title: 'Aptitude & Logical Reasoning Masterclass Notes', type: 'PDF Document', category: 'Aptitude' },
];

export default function StudentStudyMaterialsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Study Materials</h1>
        <p className="text-slate-400 text-sm mt-0.5">Download placement preparation notes, roadmaps, and cheat sheets</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {studentMaterials.map((m) => (
          <div key={m.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">{m.category}</span>
              <h3 className="font-bold text-white text-base">{m.title}</h3>
              <p className="text-xs text-slate-500">{m.type}</p>
            </div>
            <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold transition">
              Download PDF
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
