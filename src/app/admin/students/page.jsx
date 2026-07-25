// src/app/admin/students/page.jsx
'use client';

import React, { useState } from 'react';

// Mock Data for All Students
const ALL_STUDENTS = [
  { id: 1, name: 'Rahul Sharma', roll: '2022CSE001', branch: 'CSE', cgpa: '8.75', status: 'Placed' },
  { id: 2, name: 'Priya Patel', roll: '2022CSE042', branch: 'CSE', cgpa: '9.20', status: 'Unplaced' },
  { id: 3, name: 'Amit Kumar', roll: '2022ECE015', branch: 'ECE', cgpa: '7.80', status: 'Unplaced' },
];

// Mock Data for Pending Approvals (Marks/CGPA updates)
const PENDING_APPROVALS = [
  { 
    id: 101, 
    studentName: 'Rahul Sharma', 
    roll: '2022CSE001', 
    updateType: 'CGPA & Marks Update',
    oldCgpa: '8.50',
    newCgpa: '8.75',
    document: 'Semester_6_Memo.pdf',
    date: 'Jul 24, 2026'
  }
];

export default function AdminStudentsPage() {
  const [activeTab, setActiveTab] = useState('Directory'); // 'Directory' or 'Approvals'
  const [approvals, setApprovals] = useState(PENDING_APPROVALS);

  const handleApprove = (id) => {
    alert('Document verified! CGPA update approved.');
    setApprovals(approvals.filter(app => app.id !== id));
  };

  const handleReject = (id) => {
    alert('Update rejected. Notification sent to student.');
    setApprovals(approvals.filter(app => app.id !== id));
  };

  return (
    <div className="p-6 max-w-7xl mx-auto text-gray-800 font-sans">
      
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Students Management</h1>
        <p className="text-gray-500 mt-1">Manage student directory and verify academic profile updates.</p>
      </header>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab('Directory')}
          className={`pb-2 px-4 text-sm font-medium transition-colors ${
            activeTab === 'Directory' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          All Students
        </button>
        <button
          onClick={() => setActiveTab('Approvals')}
          className={`pb-2 px-4 text-sm font-medium transition-colors flex items-center gap-2 ${
            activeTab === 'Approvals' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Pending Approvals
          {approvals.length > 0 && (
            <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{approvals.length}</span>
          )}
        </button>
      </div>

      {/* Tab Content: Directory */}
      {activeTab === 'Directory' && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                <th className="px-6 py-4">Name / Roll No</th>
                <th className="px-6 py-4">Branch</th>
                <th className="px-6 py-4">CGPA</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {ALL_STUDENTS.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-bold text-gray-900">{student.name}</div>
                    <div className="text-sm text-gray-500">{student.roll}</div>
                  </td>
                  <td className="px-6 py-4 text-sm">{student.branch}</td>
                  <td className="px-6 py-4 font-medium">{student.cgpa}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      student.status === 'Placed' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {student.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">View Profile</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab Content: Approvals */}
      {activeTab === 'Approvals' && (
        <div className="space-y-4">
          {approvals.length > 0 ? (
            approvals.map((req) => (
              <div key={req.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-bold text-gray-900">{req.studentName}</h3>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{req.roll}</span>
                  </div>
                  <p className="text-sm font-medium text-blue-600 mb-1">{req.updateType}</p>
                  <p className="text-sm text-gray-600">Requested to change CGPA from <span className="font-bold line-through text-red-500">{req.oldCgpa}</span> to <span className="font-bold text-green-600">{req.newCgpa}</span></p>
                  <p className="text-xs text-gray-400 mt-2">Requested on: {req.date}</p>
                </div>

                <div className="flex flex-col gap-3 min-w-[200px]">
                  <button className="flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-gray-300">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
                    View Memo Document
                  </button>
                  <div className="flex gap-2">
                    <button onClick={() => handleApprove(req.id)} className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                      Approve
                    </button>
                    <button onClick={() => handleReject(req.id)} className="flex-1 bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white p-12 rounded-xl border border-gray-200 text-center">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-lg font-medium text-gray-900">All Caught Up!</h3>
              <p className="text-gray-500 text-sm mt-1">There are no pending profile update requests from students.</p>
            </div>
          )}
        </div>
      )}

    </div>
  );
}