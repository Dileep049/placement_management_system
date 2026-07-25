'use client';

const mockDrives = [
  { id: 1, company: 'Google Software Engineering 2026', ctc: '24.5 LPA', cutoff: '8.0 CGPA', date: '2026-08-15', status: 'Registration Open', applicants: 184 },
  { id: 2, company: 'Microsoft SDE Campus Drive', ctc: '22.0 LPA', cutoff: '7.5 CGPA', date: '2026-08-20', status: 'Upcoming', applicants: 210 },
  { id: 3, company: 'Amazon AWS Cloud Associate', ctc: '18.0 LPA', cutoff: '7.0 CGPA', date: '2026-09-02', status: 'Draft', applicants: 0 },
];

export default function AdminPlacementDrivesPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Placement Drives</h1>
          <p className="text-slate-400 text-sm mt-0.5">Schedule, monitor, and manage campus recruitment drives</p>
        </div>
        <button className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/30 transition">
          🚀 Create Placement Drive
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-800/80 text-slate-400 uppercase text-xs font-semibold">
              <tr>
                <th className="px-4 py-3.5 rounded-l-xl">Drive Name</th>
                <th className="px-4 py-3.5">CTC Package</th>
                <th className="px-4 py-3.5">Eligibility Cutoff</th>
                <th className="px-4 py-3.5">Drive Date</th>
                <th className="px-4 py-3.5">Applicants</th>
                <th className="px-4 py-3.5 rounded-r-xl">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {mockDrives.map((d) => (
                <tr key={d.id} className="hover:bg-slate-800/40 transition">
                  <td className="px-4 py-4 font-semibold text-white">{d.company}</td>
                  <td className="px-4 py-4 text-emerald-400 font-bold">{d.ctc}</td>
                  <td className="px-4 py-4">{d.cutoff}</td>
                  <td className="px-4 py-4 text-slate-400 text-xs">{d.date}</td>
                  <td className="px-4 py-4 text-blue-400 font-medium">{d.applicants} students</td>
                  <td className="px-4 py-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {d.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
