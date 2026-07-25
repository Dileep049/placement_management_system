'use client';

export default function AdminReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Placement Analytics & Reports</h1>
        <p className="text-slate-400 text-sm mt-0.5">Generate batch reports, placement statistics, and CTC distributions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
          <span className="text-2xl">📊</span>
          <h3 className="font-bold text-white text-lg">Batch Placement Rate</h3>
          <p className="text-xs text-slate-400">Export complete PDF/Excel report of batch placement percentages by department.</p>
          <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold transition">
            Generate Report
          </button>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
          <span className="text-2xl">💰</span>
          <h3 className="font-bold text-white text-lg">CTC & Salary Insights</h3>
          <p className="text-xs text-slate-400">Detailed breakdown of highest package, average CTC, and median compensation.</p>
          <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold transition">
            Generate Report
          </button>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
          <span className="text-2xl">🏢</span>
          <h3 className="font-bold text-white text-lg">Company Recruitment Log</h3>
          <p className="text-xs text-slate-400">Track hires made per recruiter, drive conversion rates, and feedback logs.</p>
          <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold transition">
            Generate Report
          </button>
        </div>
      </div>
    </div>
  );
}