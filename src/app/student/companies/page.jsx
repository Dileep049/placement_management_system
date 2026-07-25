// src/app/student/companies/page.jsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';

// Mock data for Companies
const COMPANIES_DATA = [
  { 
    id: 1, 
    name: 'TechCorp Solutions', 
    industry: 'Software & IT', 
    rating: '4.5', 
    openRoles: 2, 
    website: 'www.techcorp.example.com',
    about: 'TechCorp Solutions is a leading provider of innovative software products. We specialize in cloud computing, AI, and enterprise solutions.',
    hiringProcess: ['Aptitude Test', 'Technical Interview (2 Rounds)', 'HR Interview'],
    perks: ['Health Insurance', 'Remote Work Options', 'Annual Bonus', 'Gym Membership'],
    alumni: 12
  },
  { 
    id: 2, 
    name: 'InnovateX', 
    industry: 'FinTech', 
    rating: '4.8', 
    openRoles: 1, 
    website: 'www.innovatex.example.com',
    about: 'InnovateX is disrupting the financial sector with cutting-edge blockchain and AI-driven investment tools.',
    hiringProcess: ['Online Coding Assessment', 'System Design Round', 'Culture Fit / HR'],
    perks: ['Stock Options (ESOP)', 'Free Catered Meals', 'Flexible Timings'],
    alumni: 5
  },
  { 
    id: 3, 
    name: 'CloudNet Systems', 
    industry: 'Cloud Infrastructure', 
    rating: '4.2', 
    openRoles: 3, 
    website: 'www.cloudnetsystems.example.com',
    about: 'CloudNet provides scalable cloud hosting and network security solutions to Fortune 500 companies worldwide.',
    hiringProcess: ['Resume Shortlisting', 'Technical Test', 'Technical Panel Interview', 'HR Round'],
    perks: ['Learning Budget', 'Relocation Assistance', 'MacBook Pro provided'],
    alumni: 8
  },
  { 
    id: 4, 
    name: 'GlobalTech Analytics', 
    industry: 'Data Science & Analytics', 
    rating: '4.0', 
    openRoles: 0, 
    website: 'www.globaltechanalytics.example.com',
    about: 'We help businesses make data-driven decisions using big data analytics and machine learning models.',
    hiringProcess: ['Data Science Assignment', 'Technical Interview', 'Managerial Round'],
    perks: ['Unlimited Leaves', 'Quarterly Retreats'],
    alumni: 15
  }
];

export default function StudentCompaniesPage() {
  const [search, setSearch] = useState('');
  const [selectedCompany, setSelectedCompany] = useState(null); // State for Modal

  // Filter companies based on search input
  const filteredCompanies = COMPANIES_DATA.filter(company => 
    company.name.toLowerCase().includes(search.toLowerCase()) ||
    company.industry.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-7xl mx-auto text-gray-800 font-sans relative">
      
      {/* Header */}
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Partner Companies</h1>
          <p className="text-gray-500 mt-1">Discover and learn about companies that hire from our campus.</p>
        </div>
        
        {/* Search Bar */}
        <div className="relative w-full md:w-72">
          <input 
            type="text" 
            placeholder="Search by name or industry..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
          />
          <svg className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </header>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCompanies.length > 0 ? (
          filteredCompanies.map((company) => (
            <div key={company.id} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden">
              <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center text-gray-700 font-bold text-2xl border border-gray-300 shadow-sm">
                    {company.name.charAt(0)}
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-50 text-yellow-700 px-2.5 py-1 rounded-full text-xs font-bold border border-yellow-200">
                    ⭐ {company.rating}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-1">{company.name}</h3>
                <p className="text-sm font-medium text-gray-500 mb-4">{company.industry}</p>
                
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    <span className={company.openRoles > 0 ? 'text-green-600 font-medium' : 'text-gray-500'}>
                      {company.openRoles > 0 ? `${company.openRoles} Active Drives` : 'No Active Drives'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                    <span>{company.alumni} Alumni working here</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-4 border-t border-gray-100 bg-gray-50">
                <button 
                  onClick={() => setSelectedCompany(company)}
                  className="w-full py-2.5 rounded-lg text-sm font-bold bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors shadow-sm"
                >
                  View Profile
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-gray-500">
            No companies found matching "{search}".
          </div>
        )}
      </div>

      {/* COMPANY PROFILE MODAL */}
      {selectedCompany && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-fade-in-up">
            
            {/* Modal Header */}
            <div className="relative bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white">
              <button 
                onClick={() => setSelectedCompany(null)} 
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-black/20 hover:bg-black/40 p-2 rounded-full transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center text-blue-600 font-bold text-4xl shadow-lg">
                  {selectedCompany.name.charAt(0)}
                </div>
                <div>
                  <h2 className="text-3xl font-bold">{selectedCompany.name}</h2>
                  <p className="text-blue-100 mt-1 font-medium">{selectedCompany.industry} | ⭐ {selectedCompany.rating}</p>
                  <a href={`https://${selectedCompany.website}`} target="_blank" rel="noreferrer" className="text-sm text-blue-200 hover:text-white underline mt-2 inline-block">
                    {selectedCompany.website}
                  </a>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-8 overflow-y-auto bg-gray-50 flex-1">
              
              {/* About Section */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-200 pb-2">About the Company</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {selectedCompany.about}
                </p>
              </div>

              {/* Hiring Process */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-200 pb-2">Standard Hiring Process</h3>
                <ul className="space-y-3">
                  {selectedCompany.hiringProcess.map((step, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-700 bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
                      <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold mr-3 shrink-0">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Perks & Benefits */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-200 pb-2">Perks & Benefits</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedCompany.perks.map((perk, index) => (
                    <span key={index} className="px-3 py-1.5 bg-green-50 text-green-700 text-xs font-semibold rounded-md border border-green-200">
                      ✨ {perk}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-white border-t border-gray-200 flex justify-end gap-4">
              <button 
                onClick={() => setSelectedCompany(null)}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors text-sm"
              >
                Close
              </button>
              {selectedCompany.openRoles > 0 ? (
                <Link href="/student/drives" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow-sm transition-colors text-sm flex items-center gap-2">
                  View Open Roles
                </Link>
              ) : (
                <button disabled className="px-6 py-2 bg-gray-200 text-gray-500 rounded-lg font-medium cursor-not-allowed text-sm">
                  No Active Roles
                </button>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}