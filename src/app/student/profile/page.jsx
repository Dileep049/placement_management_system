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

  const handleSave = () => {
    setIsEditing(false);
    alert('Profile updated successfully!');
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
                <p className="text-sm font-medium text-gray-800">{student.phone}</p>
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
                  disabled={!isEditing}
                  value={student.linkedin} 
                  className="w-full text-sm p-2 border border-gray-300 rounded-md bg-gray-50 disabled:bg-gray-100 disabled:text-gray-500"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500">GitHub</label>
                <input 
                  type="text" 
                  disabled={!isEditing}
                  value={student.github} 
                  className="w-full text-sm p-2 border border-gray-300 rounded-md bg-gray-50 disabled:bg-gray-100 disabled:text-gray-500"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500">Portfolio Website</label>
                <input 
                  type="text" 
                  disabled={!isEditing}
                  value={student.portfolio} 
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
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg text-center">
                <p className="text-xs text-blue-600 font-semibold uppercase">Current CGPA</p>
                <p className="text-xl font-bold text-blue-800 mt-1">{student.cgpa}</p>
              </div>
              <div className="p-4 bg-red-50 border border-red-100 rounded-lg text-center">
                <p className="text-xs text-red-600 font-semibold uppercase">Backlogs</p>
                <p className="text-xl font-bold text-red-800 mt-1">{student.activeBacklogs}</p>
              </div>
              <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-center">
                <p className="text-xs text-gray-500 font-semibold uppercase">12th / Inter</p>
                <p className="text-xl font-bold text-gray-800 mt-1">{student.twelfthPercentage}</p>
              </div>
              <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-center">
                <p className="text-xs text-gray-500 font-semibold uppercase">10th / SSC</p>
                <p className="text-xl font-bold text-gray-800 mt-1">{student.tenthPercentage}</p>
              </div>
            </div>
            
            <p className="text-xs text-gray-400 mt-4 italic">* Academic details can only be updated by the Admin / Placement Cell.</p>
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