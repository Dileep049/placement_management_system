// src/app/student/profile/page.jsx
'use client';

import React, { useState } from 'react';

export default function StudentProfilePage() {
  // Mock Student Data
  const [student, setStudent] = useState({
    name: 'Rahul Sharma',
    email: 'rahul.s@college.edu',
    phone: '+91 9876543210',
    rollNo: '2022CSE001',
    branch: 'Computer Science and Engineering',
    batch: '2022 - 2026',
    cgpa: '8.75',
    activeBacklogs: '0',
    tenthPercentage: '92%',
    twelfthPercentage: '89%',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript', 'Node.js', 'Python'],
    github: 'github.com/rahulsharma',
    linkedin: 'linkedin.com/in/rahulsharma',
    portfolio: 'rahulsharma.dev'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [proofFile, setProofFile] = useState(null);

  // Handle generic input changes
  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    // If editing academic details, force document upload
    if (isEditing && !proofFile) {
      alert("Please upload your results/marks memo as proof to update your CGPA and marks.");
      return;
    }
    
    setIsEditing(false);
    setProofFile(null); // Reset file after saving
    alert('Profile and academic documents submitted! Changes are pending Admin verification.');
  };

  return (
    <div className="p-6 max-w-5xl mx-auto text-gray-800 font-sans">
      
      {/* Header */}
      <header className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
          <p className="text-gray-500 mt-1">Manage your academic details and professional links.</p>
        </div>
        <button 
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md shadow-sm transition-colors font-medium text-sm"
        >
          {isEditing ? 'Save Changes' : 'Edit Profile'}
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Basic Info Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-3xl font-bold mb-4">
              {student.name.charAt(0)}
            </div>
            <h2 className="text-xl font-bold text-gray-900">{student.name}</h2>
            <p className="text-sm text-gray-500 mb-4">{student.rollNo}</p>
            
            <div className="w-full bg-gray-50 p-4 rounded-lg border border-gray-100 text-left space-y-3">
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Email</p>
                <p className="text-sm font-medium text-gray-800">{student.email}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Phone</p>
                {isEditing ? (
                  <input type="text" name="phone" value={student.phone} onChange={handleChange} className="w-full mt-1 p-1 text-sm border border-gray-300 rounded" />
                ) : (
                  <p className="text-sm font-medium text-gray-800">{student.phone}</p>
                )}
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
            <h3 className="font-bold text-gray-900">Professional Links</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-500">LinkedIn</label>
                <input 
                  type="text" 
                  name="linkedin"
                  disabled={!isEditing}
                  value={student.linkedin} 
                  onChange={handleChange}
                  className="w-full text-sm p-2 border border-gray-300 rounded-md bg-gray-50 disabled:bg-gray-100 disabled:text-gray-500"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500">GitHub</label>
                <input 
                  type="text" 
                  name="github"
                  disabled={!isEditing}
                  value={student.github} 
                  onChange={handleChange}
                  className="w-full text-sm p-2 border border-gray-300 rounded-md bg-gray-50 disabled:bg-gray-100 disabled:text-gray-500"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500">Portfolio Website</label>
                <input 
                  type="text" 
                  name="portfolio"
                  disabled={!isEditing}
                  value={student.portfolio} 
                  onChange={handleChange}
                  className="w-full text-sm p-2 border border-gray-300 rounded-md bg-gray-50 disabled:bg-gray-100 disabled:text-gray-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Academic Details & Skills */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Academic Info */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Academic Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Branch</label>
                <input type="text" disabled value={student.branch} className="w-full text-sm p-2 border border-gray-200 rounded-md bg-gray-50 text-gray-700" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Batch</label>
                <input type="text" disabled value={student.batch} className="w-full text-sm p-2 border border-gray-200 rounded-md bg-gray-50 text-gray-700" />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
              {/* CGPA */}
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg text-center flex flex-col justify-center">
                <p className="text-xs text-blue-600 font-semibold uppercase">Current CGPA</p>
                {isEditing ? (
                  <input type="text" name="cgpa" value={student.cgpa} onChange={handleChange} className="w-full mt-2 text-center text-lg font-bold text-blue-800 bg-white border border-blue-300 rounded p-1 focus:outline-none focus:ring-1 focus:ring-blue-500" />
                ) : (
                  <p className="text-xl font-bold text-blue-800 mt-1">{student.cgpa}</p>
                )}
              </div>
              
              {/* Backlogs */}
              <div className="p-4 bg-red-50 border border-red-100 rounded-lg text-center flex flex-col justify-center">
                <p className="text-xs text-red-600 font-semibold uppercase">Backlogs</p>
                {isEditing ? (
                  <input type="text" name="activeBacklogs" value={student.activeBacklogs} onChange={handleChange} className="w-full mt-2 text-center text-lg font-bold text-red-800 bg-white border border-red-300 rounded p-1 focus:outline-none focus:ring-1 focus:ring-red-500" />
                ) : (
                  <p className="text-xl font-bold text-red-800 mt-1">{student.activeBacklogs}</p>
                )}
              </div>

              {/* 12th / Inter */}
              <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-center flex flex-col justify-center">
                <p className="text-xs text-gray-500 font-semibold uppercase">12th / Inter</p>
                {isEditing ? (
                  <input type="text" name="twelfthPercentage" value={student.twelfthPercentage} onChange={handleChange} className="w-full mt-2 text-center text-lg font-bold text-gray-800 bg-white border border-gray-300 rounded p-1 focus:outline-none focus:ring-1 focus:ring-gray-400" />
                ) : (
                  <p className="text-xl font-bold text-gray-800 mt-1">{student.twelfthPercentage}</p>
                )}
              </div>

              {/* 10th / SSC */}
              <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-center flex flex-col justify-center">
                <p className="text-xs text-gray-500 font-semibold uppercase">10th / SSC</p>
                {isEditing ? (
                  <input type="text" name="tenthPercentage" value={student.tenthPercentage} onChange={handleChange} className="w-full mt-2 text-center text-lg font-bold text-gray-800 bg-white border border-gray-300 rounded p-1 focus:outline-none focus:ring-1 focus:ring-gray-400" />
                ) : (
                  <p className="text-xl font-bold text-gray-800 mt-1">{student.tenthPercentage}</p>
                )}
              </div>
            </div>

            {/* MANDATORY PROOF UPLOAD (Only visible when editing) */}
            {isEditing ? (
              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm font-semibold text-yellow-800 mb-2 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                  Proof Required for Academic Changes
                </p>
                <p className="text-xs text-yellow-700 mb-3">
                  If you are updating your CGPA or marks, you must upload a scanned copy of your results/memo for admin verification.
                </p>
                <input 
                  type="file" 
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => setProofFile(e.target.files[0])}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-yellow-100 file:text-yellow-700 hover:file:bg-yellow-200 cursor-pointer"
                />
              </div>
            ) : (
              <p className="text-xs text-gray-400 mt-4 italic">* Academic details require admin verification via uploaded proof.</p>
            )}
          </div>

          {/* Technical Skills */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900">Technical Skills</h3>
              {isEditing && (
                <button className="text-xs font-medium text-blue-600 hover:text-blue-800">
                  + Add Skill
                </button>
              )}
            </div>
            
            <div className="flex flex-wrap gap-2">
              {student.skills.map((skill, index) => (
                <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800 border border-gray-200">
                  {skill}
                  {isEditing && (
                    <button className="ml-2 text-gray-400 hover:text-red-500">×</button>
                  )}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}