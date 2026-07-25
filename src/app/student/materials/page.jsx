// src/app/student/study-materials/page.jsx
'use client';

import React, { useState } from 'react';

// Mock data for Study Materials
const STUDY_MATERIALS = [
  { id: 1, title: 'TCS NQT Aptitude Questions 2026', category: 'Aptitude', size: '2.4 MB', type: 'PDF' },
  { id: 2, title: 'Data Structures & Algorithms Cheat Sheet', category: 'Technical', size: '1.8 MB', type: 'PDF' },
  { id: 3, title: 'Top 50 HR Interview Questions & Answers', category: 'Interview Prep', size: '3.1 MB', type: 'PDF' },
  { id: 4, title: 'Operating Systems - Core Concepts', category: 'Core Subjects', size: '4.5 MB', type: 'PDF' },
  { id: 5, title: 'DBMS SQL Queries Practice Guide', category: 'Technical', size: '2.0 MB', type: 'PDF' },
  { id: 6, title: 'Logical Reasoning Shortcuts', category: 'Aptitude', size: '1.2 MB', type: 'PDF' },
];

export default function StudentStudyMaterialsPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Aptitude', 'Technical', 'Core Subjects', 'Interview Prep'];

  // FILTER LOGIC
  const filteredMaterials = STUDY_MATERIALS.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // DOWNLOAD LOGIC (Generates a dummy file on the fly)
  const handleDownload = (fileName) => {
    // 1. Create dummy text content for the file
    const fileContent = `This is a sample document for: ${fileName}\n\nNote: In the real application, this will download the actual file from the backend/cloud storage (like AWS S3 or Cloudinary).`;
    
    // 2. Create a Blob (Binary Large Object) to simulate a file
    const blob = new Blob([fileContent], { type: 'text/plain' });
    
    // 3. Create a temporary URL for the Blob
    const url = window.URL.createObjectURL(blob);
    
    // 4. Create an invisible anchor tag (<a>), set the URL, and click it programmatically
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileName.replace(/\s+/g, '_')}.pdf`; // Replace spaces with underscores
    document.body.appendChild(a);
    a.click();
    
    // 5. Cleanup
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);

    alert(`Downloading ${fileName}...`);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto text-gray-800 font-sans">
      
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Study Materials</h1>
        <p className="text-gray-500 mt-1">Download resources to prepare for your upcoming placement drives.</p>
      </header>

      {/* Controls: Search & Filters */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
        <div className="relative w-full md:w-96">
          <input 
            type="text" 
            placeholder="Search materials..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
          />
          <svg className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Category Chips */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2 md:pb-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat 
                  ? 'bg-blue-600 text-white shadow-sm' 
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Materials List */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {filteredMaterials.length > 0 ? (
          <ul className="divide-y divide-gray-100">
            {filteredMaterials.map((item) => (
              <li key={item.id} className="p-5 hover:bg-gray-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                
                <div className="flex items-start gap-4">
                  {/* PDF Icon */}
                  <div className="w-12 h-12 bg-red-50 text-red-500 rounded-lg flex items-center justify-center shrink-0 border border-red-100">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" /></svg>
                  </div>
                  
                  <div>
                    <h3 className="text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{item.title}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded">
                        {item.category}
                      </span>
                      <span className="text-xs text-gray-400 font-medium">
                        {item.size} • {item.type}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Download Button */}
                <button 
                  onClick={() => handleDownload(item.title)}
                  className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors shadow-sm shrink-0"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  Download
                </button>
                
              </li>
            ))}
          </ul>
        ) : (
          <div className="p-12 text-center">
            <h3 className="text-lg font-medium text-gray-900">No materials found</h3>
            <p className="text-gray-500 mt-1">Try searching with a different keyword or category.</p>
          </div>
        )}
      </div>

    </div>
  );
}