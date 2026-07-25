'use client';

const studentCompanies = [
  { id: 1, name: 'Google', package: '24.5 LPA', role: 'Software Engineer', eligible: true },
  { id: 2, name: 'Microsoft', package: '22.0 LPA', role: 'SDE-1', eligible: true },
  { id: 3, name: 'Amazon', package: '18.0 LPA', role: 'Cloud Engineer', eligible: true },
  { id: 4, name: 'Goldman Sachs', package: '20.0 LPA', role: 'Analyst', eligible: false, reason: 'CGPA cutoff 9.0 required' },
];

export default function StudentCompaniesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Recruiting Companies</h1>
        <p className="text-slate-400 text-sm mt-0.5">Explore corporate recruiters participating in campus placements</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {studentCompanies.map((c) => (
          <div key={c.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-lg">{c.name}</h3>
              <span className="text-emerald-400 font-bold text-sm">{c.package}</span>
            </div>
            <p className="text-xs text-slate-400">Target Role: <span className="text-slate-200">{c.role}</span></p>
            <div className="pt-2 flex items-center justify-between text-xs border-t border-slate-800">
              {c.eligible ? (
                <span className="text-emerald-400 font-medium">✅ You meet eligibility criteria</span>
              ) : (
                <span className="text-amber-400 font-medium">⚠️ {c.reason}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}