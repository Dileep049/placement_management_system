'use client';

const mockMaterials = [
  { id: 1, title: 'Data Structures & Algorithms Cheat Sheet 2026', type: 'PDF Guide', downloads: 340 },
  { id: 2, title: 'System Design Interview Handbook (HLD & LLD)', type: 'E-Book', downloads: 215 },
  { id: 3, title: 'Top 100 SQL Interview Questions & Solutions', type: 'Cheatsheet', downloads: 412 },
  { id: 4, title: 'Aptitude & Logical Reasoning Masterclass Notes', type: 'PDF Document', downloads: 290 },
];

export default function AdminStudyMaterialsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Study Materials</h1>
          <p className="text-slate-400 text-sm mt-0.5">Upload placement guides, roadmaps, and preparation materials</p>
        </div>
        <button className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/30 transition">
          + Upload Resource
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockMaterials.map((m) => (
          <div key={m.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">{m.type}</span>
              <h3 className="font-bold text-white text-base">{m.title}</h3>
              <p className="text-xs text-slate-500">{m.downloads} total downloads</p>
            </div>
            <button className="p-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs transition">
              Manage
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
