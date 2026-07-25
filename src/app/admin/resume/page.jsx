// src/app/admin/resume/page.jsx
'use client';

import React, { useState } from 'react';

// Mock data: Ee data ni manam state lo pedutunnam so that status update cheyagalam
const INITIAL_RESUMES = [
  { id: 'RS-101', name: 'Rahul Sharma', email: 'rahul.s@example.com', date: 'Jul 23, 2026', role: 'Frontend Developer', status: 'Pending Review' },
  { id: 'RS-102', name: 'Priya Patel', email: 'priya.p@example.com', date: 'Jul 22, 2026', role: 'Full Stack Engineer', status: 'Approved' },
  { id: 'RS-103', name: 'Amit Kumar', email: 'amit.k@example.com', date: 'Jul 20, 2026', role: 'Data Scientist', status: 'Needs Update' },
  { id: 'RS-104', name: 'Neha Gupta', email: 'neha.g@example.com', date: 'Jul 19, 2026', role: 'UI/UX Designer', status: 'Approved' },
  { id: 'RS-105', name: 'Vikram Singh', email: 'vikram.s@example.com', date: 'Jul 18, 2026', role: 'Backend Developer', status: 'Pending Review' },
];

export default function AdminResumePage() {
  const [resumes, setResumes] = useState(INITIAL_RESUMES);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Modal States
  const [viewResume, setViewResume] = useState(null); // For viewing resume
  const [feedbackResume, setFeedbackResume] = useState(null); // For giving feedback
  const [feedbackText, setFeedbackText] = useState('');

  // Calculate summary stats dynamically
  const totalResumes = resumes.length;
  const pendingReviews = resumes.filter(r => r.status === 'Pending Review').length;
  const approvedResumes = resumes.filter(r => r.status === 'Approved').length;

  // Filter logic
  const filteredResumes = resumes.filter((resume) => {
    const matchesSearch = resume.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          resume.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || resume.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Handle Feedback Submission & Status Change
  const handleStatusUpdate = (status) => {
    if (!feedbackResume) return;

    // Update the state to reflect the new status
    setResumes(resumes.map(r => 
      r.id === feedbackResume.id ? { ...r, status: status } : r
    ));

    alert(`Feedback sent to ${feedbackResume.name}. Status updated to: ${status}`);
    
    // Close modal and reset text
    setFeedbackResume(null);
    setFeedbackText('');
  };

  return (
    <div className="p-6 max-w-7xl mx-auto text-gray-800 font-sans relative">
      
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Resume Management</h1>
        <p className="text-gray-500 mt-1">Review student resumes, provide feedback, and track approvals.</p>
      </header>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Submissions</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{totalResumes}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm bg-blue-50/30">
          <p className="text-sm font-medium text-blue-600">Pending Reviews</p>
          <p className="text-3xl font-bold text-blue-700 mt-2">{pendingReviews}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-green-100 shadow-sm bg-green-50/30">
          <p className="text-sm font-medium text-green-600">Approved</p>
          <p className="text-3xl font-bold text-green-700 mt-2">{approvedResumes}</p>
        </div>
      </div>

      {/* Controls: Search and Filter */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
        <div className="relative w-full sm:w-96">
          <input
            type="text"
            placeholder="Search by student name or role..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
          />
          <svg className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm font-medium text-gray-700"
        >
          <option value="All">All Statuses</option>
          <option value="Pending Review">Pending Review</option>
          <option value="Approved">Approved</option>
          <option value="Needs Update">Needs Update</option>
        </select>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Target Role</th>
                <th className="px-6 py-4">Submitted</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredResumes.length > 0 ? (
                filteredResumes.map((resume) => (
                  <tr key={resume.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{resume.name}</div>
                      <div className="text-xs text-gray-500">{resume.email}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{resume.role}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{resume.date}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        resume.status === 'Approved' ? 'bg-green-100 text-green-800' :
                        resume.status === 'Needs Update' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {resume.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-right space-x-3">
                      {/* VIEW BUTTON */}
                      <button 
                        onClick={() => setViewResume(resume)}
                        className="text-blue-600 hover:text-blue-900 transition-colors"
                      >
                        View
                      </button>
                      {/* FEEDBACK BUTTON */}
                      <button 
                        onClick={() => setFeedbackResume(resume)}
                        className="text-gray-500 hover:text-gray-900 transition-colors"
                      >
                        Feedback
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center text-sm text-gray-500">
                    No resumes found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 1. VIEW RESUME MODAL */}
      {viewResume && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <div>
                <h2 className="text-lg font-bold text-gray-900">{viewResume.name}'s Resume</h2>
                <p className="text-xs text-gray-500">{viewResume.role}</p>
              </div>
              <button onClick={() => setViewResume(null)} className="text-gray-500 hover:text-gray-800">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            {/* Mock PDF Viewer Area */}
            <div className="flex-1 bg-gray-200 p-8 overflow-y-auto flex justify-center">
              <div className="bg-white shadow-lg w-full max-w-[700px] min-h-[900px] p-10 flex flex-col items-center justify-center border border-gray-300">
                <svg className="w-16 h-16 text-gray-300 mb-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" /></svg>
                <p className="text-gray-500 font-medium">Document Preview for {viewResume.name}</p>
                <p className="text-sm text-gray-400 mt-2">(In a real app, a PDF viewer or iframe will render here)</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. FEEDBACK & APPROVAL MODAL */}
      {feedbackResume && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col">
            
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-900">Review: {feedbackResume.name}</h2>
              <button onClick={() => setFeedbackResume(null)} className="text-gray-500 hover:text-gray-800">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <div className="p-6">
              <p className="text-sm text-gray-600 mb-4">
                Please provide detailed feedback on what needs to be changed. Once done, choose to Approve or Request Updates.
              </p>
              
              <label className="block text-sm font-medium text-gray-700 mb-1">Feedback / Suggested Changes</label>
              <textarea 
                rows="5" 
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="e.g. Please update your skills section to include React. Add your GitHub link..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm"
              ></textarea>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex flex-col sm:flex-row justify-between gap-3">
              <button 
                onClick={() => setFeedbackResume(null)}
                className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>
              <div className="flex gap-2">
                {/* Reject / Needs Update Button */}
                <button 
                  onClick={() => handleStatusUpdate('Needs Update')}
                  className="px-4 py-2 bg-red-50 text-red-600 border border-red-200 rounded-md shadow-sm text-sm font-medium hover:bg-red-100"
                >
                  Request Update
                </button>
                {/* Approve Button */}
                <button 
                  onClick={() => handleStatusUpdate('Approved')}
                  className="px-4 py-2 bg-green-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-green-700"
                >
                  Approve Resume
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}