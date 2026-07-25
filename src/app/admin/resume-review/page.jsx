'use client';

const mockResumes = [
  { id: 1, student: 'Rahul Sharma', branch: 'CSE', status: 'Pending Review', submittedDate: '2026-07-24' },
  { id: 2, student: 'Priya Verma', branch: 'ECE', status: 'Approved', submittedDate: '2026-07-22' },
  { id: 3, student: 'Anish Reddy', branch: 'IT', status: 'Changes Requested', submittedDate: '2026-07-20' },
];

export default function AdminResumeReviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Resume Review Desk</h1>
        <p className="text-slate-400 text-sm mt-0.5">Evaluate and give feedback on student resumes before drive submissions</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-800/80 text-slate-400 uppercase text-xs font-semibold">
              <tr>
                <th className="px-4 py-3.5 rounded-l-xl">Student Name</th>
                <th className="px-4 py-3.5">Branch</th>
                <th className="px-4 py-3.5">Submitted Date</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 rounded-r-xl">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {mockResumes.map((r) => (
                <tr key={r.id} className="hover:bg-slate-800/40 transition">
                  <td className="px-4 py-4 font-semibold text-white">{r.student}</td>
                  <td className="px-4 py-4">{r.branch}</td>
                  <td className="px-4 py-4 text-slate-400 text-xs">{r.submittedDate}</td>
                  <td className="px-4 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      r.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      r.status === 'Pending Review' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                      'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <button className="px-3 py-1.5 bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white rounded-lg text-xs font-medium transition">
                      Review Resume
                    </button>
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
