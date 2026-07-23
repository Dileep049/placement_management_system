'use client';

import Link from 'next/link';

export default function StudentDashboard() {
  // Placeholder data for the UI
  const stats = [
    { title: 'Total Applications', value: '12', color: 'bg-blue-500' },
    { title: 'Shortlisted', value: '4', color: 'bg-purple-500' },
    { title: 'Interviews Pending', value: '2', color: 'bg-orange-500' },
    { title: 'Offers Received', value: '0', color: 'bg-green-500' },
  ];

  const upcomingDrives = [
    { id: 1, company: 'TechCorp Solutions', role: 'Software Engineer', date: 'Oct 24, 2026', deadline: 'Oct 22, 2026' },
    { id: 2, company: 'InnovateX', role: 'Data Analyst', date: 'Oct 26, 2026', deadline: 'Oct 24, 2026' },
    { id: 3, company: 'Alpha Finance', role: 'Financial Analyst', date: 'Nov 02, 2026', deadline: 'Oct 30, 2026' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Student Dashboard</h1>
            <p className="text-gray-500 mt-1">Track your placement journey and upcoming opportunities.</p>
          </div>
          <Link 
            href="/student/profile" 
            className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm"
          >
            Update Profile
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col justify-center hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-2">
                <span className={`w-3 h-3 rounded-full ${stat.color}`}></span>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
              </div>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Upcoming Drives Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Placement Drives</h3>
            <Link href="/student/drives" className="text-sm text-blue-600 hover:text-blue-800 font-medium">
              Browse all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Drive Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Apply By</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {upcomingDrives.map((drive) => (
                  <tr key={drive.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{drive.company}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{drive.role}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{drive.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-red-500 font-medium">{drive.deadline}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button className="text-blue-600 hover:text-blue-900 text-sm font-medium">
                        Apply Now
                      </button>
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