// src/app/student/materials/page.jsx
'use client';

import React, { useState } from 'react';

// Mock data: Idi database nundi vastundi (Admin upload chesina data)
const CATEGORIES = ['All', 'Aptitude', 'Technical', 'Interview Prep', 'Company Specific'];

const MATERIALS = [
  {
    id: 1,
    title: 'TCS NQT Previous Year Questions',
    description: 'Detailed solutions for the last 5 years of TCS NQT coding and aptitude rounds.',
    category: 'Company Specific',
    fileType: 'PDF',
    fileSize: '4.2 MB',
    uploadDate: 'Jul 20, 2026',
  },
  {
    id: 2,
    title: 'Quantitative Aptitude Formulae',
    description: 'Quick revision notes for time & work, probability, and permutations.',
    category: 'Aptitude',
    fileType: 'PDF',
    fileSize: '1.8 MB',
    uploadDate: 'Jul 18, 2026',
  },
  {
    id: 3,
    title: 'Top 100 React Interview Questions',
    description: 'Commonly asked frontend questions with code examples.',
    category: 'Technical',
    fileType: 'Doc',
    fileSize: '2.1 MB',
    uploadDate: 'Jul 15, 2026',
  },
  {
    id: 4,
    title: 'HR Interview Tips & Tricks',
    description: 'How to answer "Tell me about yourself" and other behavioral questions.',
    category: 'Interview Prep',
    fileType: 'Video Link',
    fileSize: 'N/A',
    uploadDate: 'Jul 10, 2026',
  },
  {
    id: 5,
    title: 'Data Structures Cheat Sheet',
    description: 'Time complexities and basic implementations of trees, graphs, and maps.',
    category: 'Technical',
    fileType: 'PDF',
    fileSize: '3.5 MB',
    uploadDate: 'Jul 05, 2026',
  },
];

export default function StudentMaterialsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Filter materials based on search and selected category
  const filteredMaterials = MATERIALS.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Simulated download handler
  const handleDownload = (fileName) => {
    // Real app lo idi file URL ki link avutundi
    alert(`Downloading: ${fileName}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Study Materials</h1>
          <p className="mt-2 text-gray-600">Access prep materials, previous papers, and guides uploaded by the placement cell.</p>
        </div>

        {/* Search and Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          
          {/* Search Bar */}
          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-colors"
              placeholder="Search by topic, company, or subject..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Category Pills */}
          <div className="flex overflow-x-auto pb-2 md:pb-0 gap-2 hide-scrollbar">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Materials Grid */}
        {filteredMaterials.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMaterials.map((material) => (
              <div key={material.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col hover:shadow-md transition-shadow">
                
                {/* Card Header (Type Badge & Date) */}
                <div className="flex justify-between items-start mb-4">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold ${
                    material.category === 'Company Specific' ? 'bg-purple-100 text-purple-800' : 
                    material.category === 'Technical' ? 'bg-blue-100 text-blue-800' : 
                    material.category === 'Aptitude' ? 'bg-orange-100 text-orange-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {material.category}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">{material.uploadDate}</span>
                </div>

                {/* Card Body */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {/* Icon based on file type */}
                    {material.fileType === 'PDF' && (
                      <svg className="w-5 h-5 text-red-500 shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
                    )}
                    {material.fileType === 'Doc' && (
                      <svg className="w-5 h-5 text-blue-500 shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
                    )}
                    <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{material.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2 mt-2">{material.description}</p>
                </div>

                {/* Card Footer */}
                <div className="mt-6 flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-500 font-medium">{material.fileType}</span>
                    <span className="text-xs text-gray-400">{material.fileSize}</span>
                  </div>
                  
                  <button 
                    onClick={() => handleDownload(material.title)}
                    className="flex items-center gap-2 bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 px-4 py-2 rounded-lg font-medium text-sm transition-colors border border-blue-100"
                  >
                    {material.fileType === 'Video Link' ? (
                      <>
                        <span>View</span>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                      </>
                    ) : (
                      <>
                        <span>Download</span>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-20 bg-white rounded-xl border border-gray-200 shadow-sm">
            <svg className="mx-auto h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="mt-4 text-sm font-semibold text-gray-900">No materials found</h3>
            <p className="mt-1 text-sm text-gray-500">No documents match your current search or category filter.</p>
            <button 
              onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
              className="mt-6 text-blue-600 hover:text-blue-800 font-medium text-sm bg-blue-50 px-4 py-2 rounded-md"
            >
              Clear all filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
}