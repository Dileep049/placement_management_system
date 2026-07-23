'use client';

import Link from 'next/link';

export default function AdminDashboard() {
  // Placeholder data for the UI
  const stats = [
    { title: 'Total Students', value: '845', trend: '+12%', color: 'bg-blue-500' },
    { title: 'Placed Students', value: '312', trend: '+4%', color: 'bg-green-500' },
    { title: 'Active Drives', value: '8', trend: '2 new', color: 'bg-purple-500' },
    { title: 'Companies Visited', value: '45', trend: '+15%', color: 'bg-orange-500' },
  ];

  const recentDrives = [
    { id: 1, company: 'TechCorp Solutions', role: 'Software Engineer', date: 'Oct 24, 2026', status: 'Active' },
    { id: 2, company: 'InnovateX', role: 'Data Analyst', date: 'Oct 26, 2026', status: 'Upcoming' },
    { id: 3, company: 'CloudNet Systems', role: 'DevOps Engineer', date: 'Oct 20, 2026', status: 'Completed' },
    { id: 4, company: 'Alpha Finance', role: 'Financial Analyst', date: 'Nov 02, 2026', status: 'Upcoming' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-500 mt-1">Welcome back, Placement Officer.</p>
          </div>
          <Link 
            href="/admin/drives" 
            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
          >
            + Create New Drive
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center justify-between hover:shadow-md transition-shadow">
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className="text-right">
                <span className={`inline-block w-3 h-3 rounded-full ${stat.color} mb-4`}></span>
                <p className="text-sm font-medium text-green-600">{stat.trend}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Drives Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Recent Placement Drives</h3>
            <Link href="/admin/drives" className="text-sm text-blue-600 hover:text-blue-800 font-medium">
              View all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentDrives.map((drive) => (
                  <tr key={drive.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{drive.company}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{drive.role}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{drive.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                        ${drive.status === 'Active' ? 'bg-green-100 text-green-800' : 
                          drive.status === 'Upcoming' ? 'bg-blue-100 text-blue-800' : 
                          'bg-gray-100 text-gray-800'}`}>
                        {drive.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}