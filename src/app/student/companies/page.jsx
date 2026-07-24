// src/app/student/companies/page.jsx
'use client';

import React, { useState } from 'react';

// Mock data for recruiting companies
const COMPANIES = [
  {
    id: 1,
    name: 'TechCorp Solutions',
    industry: 'IT Services & Consulting',
    rating: '4.5',
    description: 'A global leader in next-generation digital services and consulting, helping clients navigate their digital transformation.',
    openRoles: 2,
    website: 'www.techcorp.example.com'
  },
  {
    id: 2,
    name: 'InnovateX',
    industry: 'Product / SaaS',
    rating: '4.8',
    description: 'Fast-growing product startup building AI-driven analytics tools for modern marketing teams.',
    openRoles: 1,
    website: 'www.innovatex.example.com'
  },
  {
    id: 3,
    name: 'DataSystems Inc.',
    industry: 'Data & Analytics',
    rating: '4.2',
    description: 'Enterprise data management company focusing on big data infrastructure and cloud architecture.',
    openRoles: 3,
    website: 'www.datasystems.example.com'
  },
  {
    id: 4,
    name: 'Global Finance Tech',
    industry: 'FinTech',
    rating: '4.6',
    description: 'Building the next generation of digital banking solutions and payment gateways for global markets.',
    openRoles: 0,
    website: 'www.globalfinance.example.com'
  }
];

export default function StudentCompaniesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [industryFilter, setIndustryFilter] = useState('All');

  // Filter logic
  const filteredCompanies = COMPANIES.filter((company) => {
    const matchesSearch = company.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesIndustry = industryFilter === 'All' || company.industry === industryFilter;
    return matchesSearch && matchesIndustry;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Recruiting Companies</h1>
          <p className="text-gray-500 mt-1">Explore profiles of companies that hire from our campus.</p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
          <div className="relative w-full sm:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm transition-colors"
              placeholder="Search companies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <select
            value={industryFilter}
            onChange={(e) => setIndustryFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm font-medium text-gray-700 w-full sm:w-56"
          >
            <option value="All">All Industries</option>
            <option value="IT Services & Consulting">IT Services & Consulting</option>
            <option value="Product / SaaS">Product / SaaS</option>
            <option value="Data & Analytics">Data & Analytics</option>
            <option value="FinTech">FinTech</option>
          </select>
        </div>

        {/* Companies Grid */}
        {filteredCompanies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCompanies.map((company) => (
              <div key={company.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                
                <div className="p-6 flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl flex items-center justify-center text-blue-700 font-bold text-2xl border border-blue-100 shrink-0">
                      {company.name.charAt(0)}
                    </div>
                    <div className="flex items-center bg-gray-50 px-2 py-1 rounded border border-gray-200">
                      <svg className="w-3.5 h-3.5 text-yellow-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="text-xs font-medium text-gray-700">{company.rating}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{company.name}</h3>
                  <p className="text-sm text-blue-600 font-medium mb-3">{company.industry}</p>
                  
                  <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                    {company.description}
                  </p>
                  
                  <div className="flex items-center text-sm text-gray-500">
                    <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                    {company.website}
                  </div>
                </div>

                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                  <div className="text-sm">
                    {company.openRoles > 0 ? (
                      <span className="text-green-600 font-medium">{company.openRoles} Open Roles</span>
                    ) : (
                      <span className="text-gray-500">No Open Roles</span>
                    )}
                  </div>
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors">
                    View Profile
                  </button>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-gray-200 shadow-sm">
            <h3 className="mt-2 text-sm font-medium text-gray-900">No companies found</h3>
            <p className="mt-1 text-sm text-gray-500">Try adjusting your search or industry filter.</p>
          </div>
        )}

      </div>
    </div>
  );
}