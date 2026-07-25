'use client';

import { useState } from 'react';

const studentDrives = [
  { id: 1, title: 'Google Software Engineering 2026', ctc: '24.5 LPA', deadline: '2026-08-10', status: 'Applied' },
  { id: 2, title: 'Microsoft SDE Campus Drive', ctc: '22.0 LPA', deadline: '2026-08-18', status: 'Open' },
  { id: 3, title: 'Amazon AWS Associate Engineer', ctc: '18.0 LPA', deadline: '2026-08-25', status: 'Open' },
];

export default function StudentPlacementDrivesPage() {
  const [drives, setDrives] = useState(studentDrives);

  const handleApply = (id) => {
    setDrives(drives.map(d => d.id === id ? { ...d, status: 'Applied' } : d));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Placement Drives</h1>
        <p className="text-slate-400 text-sm mt-0.5">Apply for active campus recruitment drives</p>
      </div>

      <div className="space-y-4">
        {drives.map((d) => (
          <div key={d.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center justify-between flex-wrap gap-4">
            <div className="space-y-1">
              <h3 className="font-bold text-white text-lg">{d.title}</h3>
              <p className="text-xs text-slate-400">
                Package: <span className="text-emerald-400 font-bold">{d.ctc}</span> • Application Deadline: {d.deadline}
              </p>
            </div>
            {d.status === 'Applied' ? (
              <span className="px-4 py-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl text-xs font-semibold">
                ✓ Application Submitted
              </span>
            ) : (
              <button
                onClick={() => handleApply(d.id)}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold shadow-lg transition"
              >
                Apply for Drive
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
