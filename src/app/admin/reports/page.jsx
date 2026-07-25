// src/app/admin/reports/page.jsx

import React from 'react';

export default function ReportsPage() {
  // Mock data for demonstration purposes
  const kpiData = [
    { id: 1, title: 'Total Revenue', value: '$54,230', trend: '+12.5%', isPositive: true },
    { id: 2, title: 'Active Users', value: '3,842', trend: '+5.2%', isPositive: true },
    { id: 3, title: 'Churn Rate', value: '2.4%', trend: '-1.1%', isPositive: false },
  ];

  const recentReports = [
    { id: 101, name: 'Q3 Financial Summary', date: 'Oct 1, 2026', status: 'Completed' },
    { id: 102, name: 'User Engagement Metrics', date: 'Sep 28, 2026', status: 'Pending' },
    { id: 103, name: 'System Error Logs', date: 'Sep 25, 2026', status: 'Completed' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto text-gray-800">
      <header className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
          <p className="text-gray-500 mt-1">Overview of your system's performance and analytics.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md shadow-sm transition-colors font-medium">
          Generate New Report
        </button>
      </header>

      {/* KPI Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {kpiData.map((kpi) => (
          <div key={kpi.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <h3 className="text-sm font-medium text-gray-500 mb-2">{kpi.title}</h3>
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-gray-900">{kpi.value}</span>
              <span className={`text-sm font-semibold ${kpi.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {kpi.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Data Table Section */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Recent Reports</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm">
                <th className="px-6 py-3 font-medium">Report Name</th>
                <th className="px-6 py-3 font-medium">Date Generated</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentReports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{report.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{report.date}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      report.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {report.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-right">
                    <button className="text-blue-600 hover:text-blue-900 font-medium">Download</button>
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