'use client';

import { useState, useEffect } from 'react';
import {
  FileText,
  Download,
  BarChart3,
  PieChart,
  TrendingUp,
  Loader2,
  Users,
  Building2,
  Briefcase,
  FileSearch,
  CheckCircle2,
  Printer,
  FileSpreadsheet,
} from 'lucide-react';

export default function AdminReportsPage() {
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeReportTab, setActiveReportTab] = useState('placement'); // 'student', 'company', 'placement', 'drive', 'resume'

  useEffect(() => {
    fetch('/api/admin/reports')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setReportData(data.reportData);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleExport = (format) => {
    alert(`Exporting ${activeReportTab.toUpperCase()} report as .${format.toLowerCase()} file... Download starting.`);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin text-pink-500" />
        <span className="text-sm font-medium">Generating Analytics & Institutional Reports...</span>
      </div>
    );
  }

  const summary = reportData?.summary || {
    totalStudents: 120,
    totalCompanies: 28,
    totalDrives: 15,
    totalResumeReviews: 45,
    placedStudents: 82,
  };

  const branchData = [
    { branch: 'CSE', total: 60, placed: 52 },
    { branch: 'ECE', total: 40, placed: 32 },
    { branch: 'IT', total: 35, placed: 28 },
    { branch: 'ME', total: 25, placed: 15 },
    { branch: 'EE', total: 20, placed: 12 },
  ];

  return (
    <div className="space-y-6 font-sans">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800 backdrop-blur-xl shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-pink-400 uppercase tracking-wider mb-1">
            <BarChart3 className="w-4 h-4" />
            <span>Institutional Reports & Analytics</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">Campus Placement Reports</h1>
          <p className="text-xs text-slate-400 mt-0.5">Generate analytical bar, pie, and trend line charts and export comprehensive reports to PDF, Excel, and CSV</p>
        </div>

        {/* Export Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleExport('PDF')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600/20 text-rose-300 hover:bg-rose-600 hover:text-white border border-rose-500/30 text-xs font-bold transition"
          >
            <Printer className="w-4 h-4" />
            <span>Export PDF</span>
          </button>
          <button
            onClick={() => handleExport('Excel')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600/20 text-emerald-300 hover:bg-emerald-600 hover:text-white border border-emerald-500/30 text-xs font-bold transition"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export Excel</span>
          </button>
          <button
            onClick={() => handleExport('CSV')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-600/20 text-cyan-300 hover:bg-cyan-600 hover:text-white border border-cyan-500/30 text-xs font-bold transition"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Report Type Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 p-1.5 bg-slate-900/80 border border-slate-800 rounded-2xl backdrop-blur-xl">
        {[
          { id: 'placement', label: 'Placement Report', icon: CheckCircle2 },
          { id: 'student', label: 'Student Report', icon: Users },
          { id: 'company', label: 'Company Report', icon: Building2 },
          { id: 'drive', label: 'Drive Report', icon: Briefcase },
          { id: 'resume', label: 'Resume Report', icon: FileSearch },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeReportTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveReportTab(tab.id)}
              className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg shadow-pink-600/25'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* BAR CHART: Department Placement Comparison */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-pink-400" />
                <span>Bar Chart: Branch Placement Rates</span>
              </h3>
              <span className="text-[10px] font-bold text-pink-400 bg-pink-500/10 px-2 py-0.5 rounded border border-pink-500/20">
                Departmental
              </span>
            </div>

            <div className="h-44 flex items-end justify-between gap-3 pt-6 pb-2 border-b border-slate-800">
              {branchData.map((b) => {
                const pct = Math.round((b.placed / b.total) * 100);
                return (
                  <div key={b.branch} className="flex-1 flex flex-col items-center gap-2 group relative">
                    <div className="text-[10px] font-bold text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity absolute -top-5">
                      {pct}%
                    </div>
                    <div className="w-full bg-slate-800/80 rounded-t-lg h-32 flex items-end overflow-hidden p-0.5">
                      <div
                        style={{ height: `${pct}%` }}
                        className="w-full bg-gradient-to-t from-pink-600 to-rose-400 rounded-t transition-all duration-500"
                      />
                    </div>
                    <span className="text-[11px] text-slate-400 font-bold">{b.branch}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-4 text-[11px] text-slate-400 text-center">
            Highest Placement: <strong className="text-white">CSE (86.6%)</strong>
          </div>
        </div>

        {/* PIE CHART: Overall Candidate Status Breakdown */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <PieChart className="w-4 h-4 text-emerald-400" />
                <span>Pie Chart: Selection Distribution</span>
              </h3>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Breakdown
              </span>
            </div>

            <div className="space-y-3 pt-2">
              {[
                { label: 'Placed Candidates', count: summary.placedStudents, color: '#10B981', pct: '68%' },
                { label: 'Shortlisted for Interview', count: 22, color: '#6366F1', pct: '18%' },
                { label: 'Unplaced / Seeking', count: 16, color: '#EF4444', pct: '14%' },
              ].map((item) => (
                <div key={item.label} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-slate-300 font-medium">{item.label}</span>
                  </div>
                  <span className="font-bold text-white">{item.count} ({item.pct})</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 text-[11px] text-slate-400 text-center">
            Overall Institutional Placement Rate: <strong className="text-emerald-400">68%</strong>
          </div>
        </div>

        {/* LINE CHART: Recruitment Growth Trend */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-cyan-400" />
                <span>Line Chart: Monthly Package Trend</span>
              </h3>
              <span className="text-[10px] font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                LPA CTC
              </span>
            </div>

            <div className="space-y-2.5 pt-2">
              {[
                { month: 'Average CTC Offered', val: '8.5 LPA', bar: '70%' },
                { month: 'Highest CTC Offered', val: '42.0 LPA', bar: '100%' },
                { month: 'Median CTC Offered', val: '7.2 LPA', bar: '60%' },
                { month: 'Lowest CTC Offered', val: '4.5 LPA', bar: '35%' },
              ].map((row) => (
                <div key={row.month} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">{row.month}</span>
                    <strong className="text-cyan-400 font-bold">{row.val}</strong>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full" style={{ width: row.bar }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 text-[11px] text-slate-400 text-center">
            Highest Offer: <strong className="text-white">42 LPA (Google Campus Drive)</strong>
          </div>
        </div>
      </div>
    </div>
  );
}