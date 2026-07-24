// src/app/admin/students/page.jsx
'use client';

import React, { useState } from 'react';

// Mock data reflecting college specific details
const INITIAL_STUDENTS = [
  { id: 1, name: 'Alex Developer', email: 'alex@college.edu', collegeId: '2022CSE001', admissionNo: 'ADM220145', branch: 'CSE', status: 'Active' },
  { id: 2, name: 'Priya Sharma', email: 'priya@college.edu', collegeId: '2022ECE042', admissionNo: 'ADM220189', branch: 'ECE', status: 'Active' },
  { id: 3, name: 'Rahul Verma', email: 'rahul@college.edu', collegeId: '2022IT015', admissionNo: 'ADM220201', branch: 'IT', status: 'Inactive' },
  { id: 4, name: 'Neha Gupta', email: 'neha@college.edu', collegeId: '2022EEE008', admissionNo: 'ADM220310', branch: 'EEE', status: 'Active' },
  { id: 5, name: 'Vikram Singh', email: 'vikram@college.edu', collegeId: '2022MECH055', admissionNo: 'ADM220405', branch: 'MECH', status: 'Active' },
];

export default function AdminStudentsPage() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [branchFilter, setBranchFilter] = useState('All');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    collegeId: '',
    admissionNo: '',
    branch: 'CSE',
  });

  // Calculate Stats
  const totalStudents = students.length;
  const activeStudents = students.filter(s => s.status === 'Active').length;
  const cseStudents = students.filter(s => s.branch === 'CSE' || s.branch === 'IT').length;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    const newStudent = {
      id: students.length + 1,
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      collegeId: formData.collegeId,
      admissionNo: formData.admissionNo,
      branch: formData.branch,
      status: 'Active' // Default status for new accounts
    };

    setStudents([newStudent, ...students]);
    alert(`Student Account Created Successfully!\nLogin credentials have been sent to ${formData.email}.`);
    
    // Reset form and close modal
    setFormData({ firstName: '', lastName: '', email: '', collegeId: '', admissionNo: '', branch: 'CSE' });
    setIsModalOpen(false);
  };

  // Filter logic
  const filteredStudents = students.filter((student) => {
    const matchesSearch = 
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      student.collegeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.admissionNo.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesBranch = branchFilter === 'All' || student.branch === branchFilter;
    
    return matchesSearch && matchesBranch;
  });

  return (
    <div className="p-6 max-w-7xl mx-auto text-gray-800 font-sans relative">
      
      {/* Header */}
      <header className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Students Directory</h1>
          <p className="text-gray-500 mt-1">Manage student accounts, branches, and admission details.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md shadow-sm transition-colors font-medium flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
          </svg>
          Add Student
        </button>
      </header>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Students</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{totalStudents}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-green-100 shadow-sm bg-green-50/30">
          <p className="text-sm font-medium text-green-600">Active Accounts</p>
          <p className="text-3xl font-bold text-green-700 mt-2">{activeStudents}</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm bg-blue-50/30">
          <p className="text-sm font-medium text-blue-600">Software Branches (CSE/IT)</p>
          <p className="text-3xl font-bold text-blue-700 mt-2">{cseStudents}</p>
        </div>
      </div>

      {/* Controls: Search and Filter */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
        <div className="relative w-full sm:w-96">
          <input
            type="text"
            placeholder="Search by Name, College ID, or Admission No..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
          />
          <svg className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <select
          value={branchFilter}
          onChange={(e) => setBranchFilter(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm font-medium text-gray-700 w-full sm:w-48"
        >
          <option value="All">All Branches</option>
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
          <option value="EEE">EEE</option>
          <option value="MECH">MECH</option>
          <option value="CIVIL">CIVIL</option>
        </select>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                <th className="px-6 py-4">Student Info</th>
                <th className="px-6 py-4">IDs & Branch</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{student.name}</div>
                      <div className="text-xs text-gray-500">{student.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-800">
                        {student.collegeId} <span className="text-gray-400 font-normal">({student.branch})</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-0.5">Adm No: {student.admissionNo}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        student.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-right space-x-3">
                      <button className="text-blue-600 hover:text-blue-900 transition-colors">Edit</button>
                      <button className="text-gray-500 hover:text-gray-900 transition-colors">Disable</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="px-6 py-10 text-center text-sm text-gray-500">
                    No students found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE STUDENT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <h2 className="text-xl font-bold text-gray-900">Register New Student</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1">
              <form id="addStudentForm" onSubmit={handleAddStudent} className="space-y-5">
                
                <div className="bg-blue-50 border border-blue-100 text-blue-700 text-sm px-4 py-3 rounded-lg mb-6 flex gap-3 items-start">
                  <svg className="w-5 h-5 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                  <p>Students cannot register themselves. When you submit this form, a default password and login instructions will be sent to the student's email address.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input type="text" name="firstName" required value={formData.firstName} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm" placeholder="e.g. Rahul" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input type="text" name="lastName" required value={formData.lastName} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm" placeholder="e.g. Sharma" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Student Email Address</label>
                  <input type="email" name="email" required value={formData.email} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm" placeholder="e.g. rahul.sharma@college.edu" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">College ID (Roll No)</label>
                    <input type="text" name="collegeId" required value={formData.collegeId} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm uppercase" placeholder="e.g. 2022CSE001" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Admission Number</label>
                    <input type="text" name="admissionNo" required value={formData.admissionNo} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm uppercase" placeholder="e.g. ADM220145" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Branch</label>
                    <select name="branch" value={formData.branch} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm bg-white">
                      <option value="CSE">CSE</option>
                      <option value="IT">IT</option>
                      <option value="ECE">ECE</option>
                      <option value="EEE">EEE</option>
                      <option value="MECH">MECH</option>
                      <option value="CIVIL">CIVIL</option>
                    </select>
                  </div>
                </div>

              </form>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end gap-3">
              <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                Cancel
              </button>
              <button type="submit" form="addStudentForm" className="px-4 py-2 bg-blue-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-blue-700">
                Create Account
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}