// src/app/student/tests/page.jsx
'use client';

import React, { useState } from 'react';

// Mock data matching the admin's uploaded coding/aptitude challenges
const ASSESSMENTS = [
  { id: 'T-001', title: 'TechCorp Aptitude Test', category: 'Aptitude & Logic', difficulty: 'Medium', duration: '60 mins', status: 'Pending', score: null },
  { id: 'T-002', title: 'InnovateX Technical Round 1', category: 'Core Subjects', difficulty: 'Hard', duration: '45 mins', status: 'Pending', score: null },
  { id: 'T-003', title: 'CloudNet Systems Pre-Screening', category: 'Verbal & Quant', difficulty: 'Easy', duration: '30 mins', status: 'Completed', score: '92/100' },
  { id: 'T-004', title: 'Weekly Coding Assessment', category: 'Data Structures', difficulty: 'Medium', duration: '90 mins', status: 'Completed', score: '85/100' },
];

export default function StudentTestsPage() {
  const [filter, setFilter] = useState('All');
  const [activeTest, setActiveTest] = useState(null); 

  const pendingCount = ASSESSMENTS.filter(a => a.status === 'Pending').length;
  const completedCount = ASSESSMENTS.filter(a => a.status === 'Completed').length;

  const filteredAssessments = ASSESSMENTS.filter(a => {
    if (filter === 'All') return true;
    return a.status === filter;
  });

  const handleStartTest = (test) => {
    setActiveTest(test);
  };

  const handleSubmitTest = () => {
    alert('Assessment submitted successfully! Your score will be updated shortly.');
    setActiveTest(null);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto text-gray-800 font-sans relative">
      
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Assessments & Tests</h1>
        <p className="text-gray-500 mt-1">Complete your pending placement tests and assignments.</p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xl">📝</div>
          <div>
            <p className="text-sm font-medium text-gray-500">Total Assessments</p>
            <p className="text-2xl font-bold text-gray-900">{ASSESSMENTS.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-yellow-200 shadow-sm bg-yellow-50 flex items-center gap-4">
          <div className="w-12 h-12 bg-yellow-200 rounded-full flex items-center justify-center text-yellow-700 text-xl">⏳</div>
          <div>
            <p className="text-sm font-medium text-yellow-700">Pending</p>
            <p className="text-2xl font-bold text-yellow-800">{pendingCount}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-green-200 shadow-sm bg-green-50 flex items-center gap-4">
          <div className="w-12 h-12 bg-green-200 rounded-full flex items-center justify-center text-green-700 text-xl">✅</div>
          <div>
            <p className="text-sm font-medium text-green-700">Completed</p>
            <p className="text-2xl font-bold text-green-800">{completedCount}</p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-4 border-b border-gray-200 mb-6 pb-2">
        {['All', 'Pending', 'Completed'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
              filter === tab 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Assessments List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredAssessments.map((assessment) => (
          <div key={assessment.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{assessment.title}</h3>
                <p className="text-sm text-gray-500">{assessment.category}</p>
              </div>
              <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                assessment.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                assessment.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {assessment.difficulty}
              </span>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center text-sm text-gray-600 mb-2">
                <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                {assessment.duration} Limit
              </div>
              
              {assessment.status === 'Completed' && (
                <div className="flex items-center text-sm font-medium text-green-600 mt-3 bg-green-50 px-3 py-2 rounded-md">
                  Score: {assessment.score}
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
              {assessment.status === 'Pending' ? (
                <button 
                  onClick={() => handleStartTest(assessment)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
                >
                  Start Assessment
                </button>
              ) : (
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-200 transition-colors border border-gray-200">
                  Review Submission
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* MOCK TEST MODAL */}
      {activeTest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4 sm:p-6">
          <div className="bg-white w-full max-w-4xl h-[85vh] rounded-xl shadow-2xl flex flex-col overflow-hidden">
            
            {/* Header */}
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
              <div>
                <h2 className="text-lg font-bold text-gray-900">{activeTest.title}</h2>
                <p className="text-xs text-gray-500">{activeTest.category}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-red-600 font-bold bg-red-50 px-3 py-1 rounded-md border border-red-100 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  {activeTest.duration} Left
                </div>
                <button onClick={() => setActiveTest(null)} className="text-gray-400 hover:text-gray-700">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            </div>

            {/* Test Body */}
            <div className="flex-1 p-8 overflow-y-auto bg-white">
              <div className="max-w-2xl mx-auto">
                <h3 className="text-xl font-bold text-gray-900 mb-6">Question 1 of 20</h3>
                <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                  If a train traveling at 60 km/h crosses a 200m long bridge in 24 seconds, what is the length of the train?
                </p>

                <div className="space-y-4">
                  {['150 m', '200 m', '250 m', '300 m'].map((option, index) => (
                    <label key={index} className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-blue-50 hover:border-blue-200 transition-colors">
                      <input type="radio" name="mock_question" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300" />
                      <span className="ml-3 text-gray-700 font-medium">{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-between items-center">
              <button className="text-gray-600 hover:text-gray-900 bg-white border border-gray-300 px-6 py-2 rounded-lg text-sm font-medium transition-colors">
                Previous
              </button>
              <div className="space-x-3">
                <button className="bg-blue-100 hover:bg-blue-200 text-blue-700 text-sm font-bold px-6 py-2 rounded-lg transition-colors">
                  Next Question
                </button>
                <button 
                  onClick={handleSubmitTest}
                  className="bg-green-600 hover:bg-green-700 text-white text-sm font-bold px-6 py-2 rounded-lg shadow-sm transition-colors"
                >
                  Submit Test
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}