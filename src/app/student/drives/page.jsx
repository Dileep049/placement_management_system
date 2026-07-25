// src/app/student/drives/page.jsx
'use client';

import React, { useState } from 'react';

// Mock data for placement drives
const INITIAL_DRIVES = [
  { id: 1, company: 'TechCorp Solutions', role: 'Software Engineer', ctc: '8.5 LPA', deadline: 'Jul 28, 2026', type: 'Full Time', location: 'Hyderabad', applied: false },
  { id: 2, company: 'InnovateX', role: 'Frontend Developer', ctc: '10.0 LPA', deadline: 'Jul 30, 2026', type: 'Full Time', location: 'Bangalore', applied: false },
  { id: 3, company: 'CloudNet Systems', role: 'Cloud Intern', ctc: '40k / month', deadline: 'Aug 05, 2026', type: 'Internship', location: 'Remote', applied: true },
];

export default function StudentDrivesPage() {
  const [drives, setDrives] = useState(INITIAL_DRIVES);
  const [search, setSearch] = useState('');
  
  // Modal State
  const [selectedDrive, setSelectedDrive] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mock Student Data (Usually fetched from database/context)
  const [studentForm, setStudentForm] = useState({
    name: 'Rahul Sharma',
    email: 'rahul.s@college.edu',
    phone: '+91 9876543210',
    branch: 'Computer Science and Engineering',
    cgpa: '8.75',
    resume: 'Rahul_Sharma_Resume_v2.pdf'
  });

  const handleApplyClick = (drive) => {
    setSelectedDrive(drive); // Open Modal
  };

  const handleFormChange = (e) => {
    setStudentForm({ ...studentForm, [e.target.name]: e.target.value });
  };

  const confirmApplication = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API Call
    setTimeout(() => {
      setDrives(drives.map(drive => 
        drive.id === selectedDrive.id ? { ...drive, applied: true } : drive
      ));
      setIsSubmitting(false);
      setSelectedDrive(null); // Close Modal
      alert(`Application sent successfully to ${selectedDrive.company}! 🎉\nThey will contact you at ${studentForm.email}.`);
    }, 1500);
  };

  // Filter logic
  const filteredDrives = drives.filter(drive => 
    drive.company.toLowerCase().includes(search.toLowerCase()) || 
    drive.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-7xl mx-auto text-gray-800 font-sans relative">
      
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Placement Drives</h1>
          <p className="text-gray-500 mt-1">Explore and apply for upcoming company drives.</p>
        </div>
        
        {/* Search Bar */}
        <div className="relative w-full md:w-72">
          <input 
            type="text" 
            placeholder="Search companies or roles..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
          />
        </div>
      </header>

      {/* Drives Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDrives.length > 0 ? (
          filteredDrives.map((drive) => (
            <div key={drive.id} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col overflow-hidden">
              <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 font-bold text-xl border border-blue-100">
                    {drive.company.charAt(0)}
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                    drive.type === 'Internship' ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'
                  }`}>
                    {drive.type}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-1">{drive.company}</h3>
                <p className="text-sm font-medium text-blue-600 mb-4">{drive.role}</p>
                
                <div className="space-y-2 text-sm text-gray-600 mb-6">
                  <div className="flex items-center gap-2"><span>💰</span> <span className="font-medium text-gray-900">{drive.ctc}</span></div>
                  <div className="flex items-center gap-2"><span>📍</span> {drive.location}</div>
                  <div className="flex items-center gap-2"><span>⏳</span> Apply by: <span className="font-medium text-red-600">{drive.deadline}</span></div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-4 border-t border-gray-100 bg-gray-50">
                {drive.applied ? (
                  <button disabled className="w-full py-2.5 rounded-lg text-sm font-bold bg-gray-200 text-gray-500 cursor-not-allowed flex items-center justify-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    Applied Successfully
                  </button>
                ) : (
                  <button 
                    onClick={() => handleApplyClick(drive)}
                    className="w-full py-2.5 rounded-lg text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors"
                  >
                    Apply Now
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-gray-500">
            No drives found matching "{search}".
          </div>
        )}
      </div>

      {/* APPLICATION FORM MODAL */}
      {selectedDrive && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up">
            
            {/* Modal Header */}
            <div className="bg-blue-600 p-6 text-white flex justify-between items-center">
              <div>
                <p className="text-blue-100 text-sm font-medium">Application Form</p>
                <h2 className="text-xl font-bold">{selectedDrive.company}</h2>
              </div>
              <button onClick={() => setSelectedDrive(null)} className="text-blue-200 hover:text-white bg-blue-700 p-2 rounded-full transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            {/* Form Body */}
            <form onSubmit={confirmApplication} className="p-6">
              <p className="text-sm text-gray-500 mb-6">
                Please verify your details before submitting your application for the <strong className="text-gray-800">{selectedDrive.role}</strong> position.
              </p>

              <div className="space-y-4">
                {/* Read-Only Details */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase">Full Name</label>
                    <input type="text" disabled value={studentForm.name} className="mt-1 w-full p-2 bg-gray-50 border border-gray-200 rounded-md text-sm text-gray-700 font-medium" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase">CGPA</label>
                    <input type="text" disabled value={studentForm.cgpa} className="mt-1 w-full p-2 bg-gray-50 border border-gray-200 rounded-md text-sm text-gray-700 font-medium" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase">Branch</label>
                  <input type="text" disabled value={studentForm.branch} className="mt-1 w-full p-2 bg-gray-50 border border-gray-200 rounded-md text-sm text-gray-700 font-medium" />
                </div>

                {/* Editable Details */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase">Email Address (Editable)</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={studentForm.email} 
                    onChange={handleFormChange}
                    className="mt-1 w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase">Phone Number (Editable)</label>
                  <input 
                    type="text" 
                    name="phone"
                    required
                    value={studentForm.phone} 
                    onChange={handleFormChange}
                    className="mt-1 w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
                  />
                </div>

                {/* Resume Selection */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase mb-1">Select Resume to Send</label>
                  <select className="w-full p-2 border border-blue-300 bg-blue-50 rounded-md text-sm font-medium text-blue-900 focus:ring-2 focus:ring-blue-500 outline-none">
                    <option>{studentForm.resume} (Default)</option>
                    <option>Tech_Resume_v1.pdf</option>
                  </select>
                  <p className="text-xs text-gray-400 mt-1">Make sure you have uploaded your latest resume in the Profile section.</p>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="mt-8 flex gap-3">
                <button type="button" onClick={() => setSelectedDrive(null)} className="flex-1 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow-md transition-colors flex justify-center items-center gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}