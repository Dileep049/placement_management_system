// src/app/student/coding/page.jsx
'use client';

import React, { useState } from 'react';

// Mock data reflecting the coding challenges uploaded by the Admin
const CODING_CHALLENGES = [
  { id: 'Q-001', title: 'Two Sum', category: 'Arrays', difficulty: 'Easy', status: 'Solved', points: 10, acceptanceRate: '85%' },
  { id: 'Q-002', title: 'Valid Parentheses', category: 'Stacks', difficulty: 'Easy', status: 'Solved', points: 10, acceptanceRate: '72%' },
  { id: 'Q-003', title: 'Merge Intervals', category: 'Arrays', difficulty: 'Medium', status: 'Attempted', points: 20, acceptanceRate: '45%' },
  { id: 'Q-004', title: 'LRU Cache', category: 'Design', difficulty: 'Medium', status: 'Unsolved', points: 20, acceptanceRate: '38%' },
  { id: 'Q-005', title: 'N-Queens', category: 'Backtracking', difficulty: 'Hard', status: 'Unsolved', points: 30, acceptanceRate: '21%' },
  { id: 'Q-006', title: 'Median of Two Sorted Arrays', category: 'Binary Search', difficulty: 'Hard', status: 'Unsolved', points: 30, acceptanceRate: '15%' },
];

export default function StudentCodingPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [activeProblem, setActiveProblem] = useState(null); // For the code editor modal
  const [code, setCode] = useState('');

  // Calculate stats
  const totalProblems = CODING_CHALLENGES.length;
  const solvedCount = CODING_CHALLENGES.filter(q => q.status === 'Solved').length;
  const pointsEarned = CODING_CHALLENGES.filter(q => q.status === 'Solved').reduce((acc, curr) => acc + curr.points, 0);

  // Filter logic
  const filteredChallenges = CODING_CHALLENGES.filter((challenge) => {
    const matchesSearch = challenge.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          challenge.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDifficulty = difficultyFilter === 'All' || challenge.difficulty === difficultyFilter;
    
    return matchesSearch && matchesDifficulty;
  });

  const handleSolveClick = (problem) => {
    setActiveProblem(problem);
    setCode(`// Write your solution for ${problem.title} here...\n\nfunction solve() {\n  \n}\n`);
  };

  const handleSubmitCode = () => {
    alert('Code submitted! Executing test cases...');
    setActiveProblem(null);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto text-gray-800 font-sans relative">
      
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Coding Practice</h1>
        <p className="text-gray-500 mt-1">Enhance your problem-solving skills with company-specific coding challenges.</p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Total Solved</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{solvedCount} <span className="text-sm font-normal text-gray-500">/ {totalProblems}</span></p>
          </div>
          <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600 text-xl">
            🏆
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Total Points</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">{pointsEarned}</p>
          </div>
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 text-xl">
            ⭐
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-6 rounded-xl shadow-sm text-white flex flex-col justify-center">
          <p className="text-gray-300 font-medium text-sm">Global Rank</p>
          <p className="text-3xl font-bold mt-1">#42</p>
        </div>
      </div>

      {/* Controls: Search and Filter */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
        <div className="relative w-full sm:w-96">
          <input
            type="text"
            placeholder="Search problems or topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
          />
          <svg className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <div className="flex gap-2">
          {['All', 'Easy', 'Medium', 'Hard'].map((level) => (
            <button
              key={level}
              onClick={() => setDifficultyFilter(level)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors border ${
                difficultyFilter === level 
                  ? 'bg-blue-50 text-blue-700 border-blue-200' 
                  : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* Problems Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Difficulty</th>
                <th className="px-6 py-4">Acceptance</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredChallenges.length > 0 ? (
                filteredChallenges.map((challenge) => (
                  <tr key={challenge.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-6 py-4">
                      {challenge.status === 'Solved' ? (
                        <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                      ) : challenge.status === 'Attempted' ? (
                        <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" /></svg>
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">{challenge.title}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{challenge.category}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        challenge.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                        challenge.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {challenge.difficulty}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {challenge.acceptanceRate}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-right">
                      <button 
                        onClick={() => handleSolveClick(challenge)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          challenge.status === 'Solved' 
                            ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                      >
                        {challenge.status === 'Solved' ? 'Solve Again' : 'Solve'}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center text-sm text-gray-500">
                    No coding challenges found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CODE EDITOR MODAL */}
      {activeProblem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4 sm:p-6">
          <div className="bg-[#1e1e1e] w-full max-w-6xl h-[90vh] rounded-xl shadow-2xl flex flex-col overflow-hidden border border-gray-700">
            
            {/* Editor Header */}
            <div className="px-6 py-4 bg-[#2d2d2d] border-b border-gray-700 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <button onClick={() => setActiveProblem(null)} className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                </button>
                <div>
                  <h2 className="text-lg font-bold text-white">{activeProblem.title}</h2>
                  <div className="flex items-center gap-2 mt-1 text-xs">
                    <span className={`px-2 py-0.5 rounded text-white ${
                      activeProblem.difficulty === 'Easy' ? 'bg-green-600' :
                      activeProblem.difficulty === 'Medium' ? 'bg-yellow-600' : 'bg-red-600'
                    }`}>
                      {activeProblem.difficulty}
                    </span>
                    <span className="text-gray-400">• {activeProblem.points} Points</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <select className="bg-[#1e1e1e] text-gray-300 text-sm rounded border border-gray-600 px-3 py-1.5 focus:outline-none focus:border-blue-500">
                  <option>JavaScript</option>
                  <option>Python 3</option>
                  <option>Java</option>
                  <option>C++</option>
                </select>
              </div>
            </div>

            {/* Editor Body */}
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
              
              {/* Left Pane: Problem Description */}
              <div className="w-full md:w-2/5 bg-[#252526] p-6 overflow-y-auto border-r border-gray-700 text-gray-300">
                <h3 className="text-lg font-bold text-white mb-4">Problem Statement</h3>
                <p className="text-sm mb-6 leading-relaxed text-gray-300">
                  Given an array of integers <code>nums</code> and an integer <code>target</code>, return indices of the two numbers such that they add up to <code>target</code>.
                  <br/><br/>
                  You may assume that each input would have <strong>exactly one solution</strong>, and you may not use the same element twice. You can return the answer in any order.
                </p>
                
                <h4 className="text-sm font-bold text-white mb-2">Example 1:</h4>
                <div className="bg-[#1e1e1e] p-4 rounded-lg text-sm font-mono border border-gray-700 mb-6 shadow-inner text-gray-300">
                  <span className="text-blue-400">Input:</span> nums = [2,7,11,15], target = 9<br/>
                  <span className="text-blue-400">Output:</span> [0,1]<br/>
                  <span className="text-blue-400">Explanation:</span> Because nums[0] + nums[1] == 9, we return [0, 1].
                </div>

                <h4 className="text-sm font-bold text-white mb-2">Constraints:</h4>
                <ul className="list-disc list-inside text-sm font-mono text-gray-400 bg-[#1e1e1e] p-4 rounded-lg border border-gray-700">
                  <li>2 &lt;= nums.length &lt;= 10^4</li>
                  <li>-10^9 &lt;= nums[i] &lt;= 10^9</li>
                  <li>-10^9 &lt;= target &lt;= 10^9</li>
                  <li>Only one valid answer exists.</li>
                </ul>
              </div>

              {/* Right Pane: Code Area */}
              <div className="w-full md:w-3/5 bg-[#1e1e1e] flex flex-col">
                <div className="bg-[#2d2d2d] px-4 py-2 border-b border-gray-700 flex text-xs text-gray-400 font-mono">
                  solution.js
                </div>
                <div className="flex-1 p-4">
                  <textarea 
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full h-full bg-transparent text-green-400 font-mono text-sm resize-none focus:outline-none leading-relaxed"
                    spellCheck="false"
                  ></textarea>
                </div>
                
                {/* Console / Terminal Area */}
                <div className="h-40 bg-[#252526] border-t border-gray-700 p-4">
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Test Results</div>
                  <div className="text-sm text-gray-500 font-mono">
                    Click "Run Code" to see console output here...
                  </div>
                </div>
              </div>

            </div>

            {/* Editor Footer */}
            <div className="px-6 py-4 bg-[#2d2d2d] border-t border-gray-700 flex justify-end items-center gap-3">
              <button className="text-gray-300 hover:text-white bg-[#3e3e42] hover:bg-[#4e4e52] text-sm font-medium px-6 py-2 rounded transition-colors">
                Run Code
              </button>
              <button 
                onClick={handleSubmitCode}
                className="bg-green-600 hover:bg-green-700 text-white text-sm font-bold px-8 py-2 rounded shadow transition-colors"
              >
                Submit
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}