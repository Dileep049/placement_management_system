// src/app/student/drives/page.jsx
'use client';

import React, { useState } from 'react';

// Mock data for placement drives
const PLACEMENT_DRIVES = [
  {
    id: 1,
    company: 'TechCorp Solutions',
    role: 'Software Development Engineer (SDE)',
    ctc: '12 LPA',
    location: 'Bangalore / Pune',
    deadline: 'Aug 15, 2026',
    date: 'Aug 20, 2026',
    status: 'Open',
    tags: ['On-Campus', 'Product Based'],
  },
  {
    id: 2,
    company: 'InnovateX',
    role: 'Frontend Developer',
    ctc: '8 LPA',
    location: 'Hyderabad',
    deadline: 'Aug 10, 2026',
    date: 'Aug 14, 2026',
    status: 'Applied',
    tags: ['Off-Campus', 'Startup'],
  },
  {
    id: 3,
    company: 'DataSystems Inc.',
    role: 'Data Analyst',
    ctc: '10 LPA',
    location: 'Remote',
    deadline: 'Aug 12, 2026',
    date: 'Aug 18, 2026',
    status: 'Open',
    tags: ['On-Campus', 'Analytics'],
  },
  {
    id: 4,
    company: 'Global Finance Tech',
    role: 'Backend Engineer',
    ctc: '15 LPA',
    location: 'Mumbai',
    deadline: 'Jul 20, 2026',
    date: 'Jul 25, 2026',
    status: 'Closed',
    tags: ['Off-Campus', 'FinTech'],
  },
];

export default function StudentDrivesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Filter drives based on search query and status
  const filteredDrives = PLACEMENT_DRIVES.filter((drive) => {
    const matchesSearch = 
      drive.company.toLowerCase().includes(searchQuery.toLowerCase()) || 
      drive.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || drive.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Placement Drives</h1>
          <p className="text-gray-500 mt-1">Discover and apply for upcoming job opportunities.</p>
        </div>

        {/* Search and Filter Controls */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
          
          {/* Search Bar */}
          <div className="relative w-full sm:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-colors"
              placeholder="Search by company or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm font-medium text-gray-700 w-full sm:w-48 transition-colors"
          >
            <option value="All">All Drives</option>
            <option value="Open">Open for Application</option>
            <option value="Applied">Already Applied</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        {/* Drives Grid */}
        {filteredDrives.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDrives.map((drive) => (
              <div key={drive.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all flex flex-col">
                
                {/* Card Header */}
                <div className="p-6 border-b border-gray-100 flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 font-bold text-xl shrink-0">
                      {drive.company.charAt(0)}
                    </div>
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                      drive.status === 'Open' ? 'bg-green-100 text-green-800' :
                      drive.status === 'Applied' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {drive.status}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{drive.company}</h3>
                  <p className="text-sm font-medium text-gray-700 mb-4">{drive.role}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {drive.ctc}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {drive.location}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {drive.tags.map((tag, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-50 border border-gray-200 text-gray-600 text-xs rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Apply By</p>
                    <p className="text-sm font-semibold text-gray-900">{drive.deadline}</p>
                  </div>
                  <button 
                    disabled={drive.status !== 'Open'}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      drive.status === 'Open' 
                        ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm' 
                        : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {drive.status === 'Open' ? 'Apply Now' : drive.status === 'Applied' ? 'Applied' : 'Closed'}
                  </button>
                </div>

              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-20 bg-white rounded-xl border border-gray-200 shadow-sm">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No drives found</h3>
            <p className="mt-1 text-sm text-gray-500">We couldn't find any placement drives matching your criteria.</p>
            <button 
              onClick={() => { setSearchQuery(''); setStatusFilter('All'); }}
              className="mt-6 text-blue-600 hover:text-blue-800 font-medium text-sm"
            >
              Clear filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
}