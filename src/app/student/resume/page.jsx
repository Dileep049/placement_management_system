// src/app/student/resume/page.jsx
'use client';

import React, { useState } from 'react';

export default function StudentResumePage() {
  // Mock State: Represents the student's current resume status in the database
  const [resumeData, setResumeData] = useState({
    fileName: 'Rahul_Sharma_Resume_2026.pdf',
    uploadDate: 'Jul 23, 2026',
    status: 'Needs Update', // Can be 'Pending Review', 'Approved', or 'Needs Update'
    adminFeedback: 'Please update your skills section to include React. Add your GitHub link at the top.',
    fileSize: '1.2 MB'
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = (e) => {
    e.preventDefault();
    if (!selectedFile) return;

    setIsUploading(true);

    // Simulate API upload delay
    setTimeout(() => {
      setResumeData({
        fileName: selectedFile.name,
        uploadDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        status: 'Pending Review',
        adminFeedback: '', // Clear old feedback on new upload
        fileSize: (selectedFile.size / (1024 * 1024)).toFixed(2) + ' MB'
      });
      setSelectedFile(null);
      setIsUploading(false);
      alert('Resume uploaded successfully! It is now pending admin review.');
    }, 1500);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto text-gray-800 font-sans">
      
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Resume Manager</h1>
        <p className="text-gray-500 mt-1">Upload your latest resume and track its approval status for placement drives.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Current Status & Feedback */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Status Card */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Current Resume Status</h2>
            
            {resumeData.fileName ? (
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex items-center gap-4 mb-4 sm:mb-0">
                  <div className="w-10 h-10 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" /></svg>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{resumeData.fileName}</p>
                    <p className="text-xs text-gray-500">Uploaded on {resumeData.uploadDate} • {resumeData.fileSize}</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                    resumeData.status === 'Approved' ? 'bg-green-100 text-green-800' :
                    resumeData.status === 'Needs Update' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {resumeData.status}
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500 italic">No resume uploaded yet.</p>
            )}

            {/* Admin Feedback Section */}
            {resumeData.status === 'Needs Update' && resumeData.adminFeedback && (
              <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-lg">
                <div className="flex items-center gap-2 mb-2 text-red-800 font-semibold">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                  Admin Feedback
                </div>
                <p className="text-sm text-red-700">{resumeData.adminFeedback}</p>
              </div>
            )}

            {resumeData.status === 'Approved' && (
              <div className="mt-6 p-4 bg-green-50 border border-green-100 rounded-lg">
                <p className="text-sm text-green-700 font-medium">
                  🎉 Your resume is approved! You can now apply for upcoming placement drives.
                </p>
              </div>
            )}
          </div>

          {/* Upload New Resume Section */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-2">Upload New Resume</h2>
            <p className="text-sm text-gray-500 mb-6">Uploading a new file will replace your current resume and reset its status to Pending Review.</p>
            
            <form onSubmit={handleUpload}>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 transition-colors">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                
                <div className="mt-4 flex text-sm text-gray-600 justify-center">
                  <label htmlFor="resume-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500">
                    <span>Upload a file</span>
                    <input id="resume-upload" name="resume-upload" type="file" className="sr-only" accept=".pdf" onChange={handleFileChange} />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500 mt-2">PDF files only, up to 5MB</p>
              </div>

              {selectedFile && (
                <div className="mt-4 p-3 bg-blue-50 text-blue-700 rounded-md text-sm font-medium flex justify-between items-center border border-blue-100">
                  <span className="truncate">{selectedFile.name}</span>
                  <button type="button" onClick={() => setSelectedFile(null)} className="text-blue-500 hover:text-blue-800">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <button 
                  type="submit" 
                  disabled={!selectedFile || isUploading}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm flex items-center gap-2"
                >
                  {isUploading ? 'Uploading...' : 'Submit Resume'}
                </button>
              </div>
            </form>
          </div>

        </div>

        {/* Right Column: Tips & Guidelines */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4">Resume Guidelines</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex gap-2">
                <span className="text-green-500">✓</span>
                Keep it to a maximum of 1-2 pages.
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">✓</span>
                Use a professional email address and working phone number.
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">✓</span>
                Highlight your technical skills and final year projects.
              </li>
              <li className="flex gap-2">
                <span className="text-green-500">✓</span>
                Include active links to your GitHub and LinkedIn profiles.
              </li>
              <li className="flex gap-2 text-red-600">
                <span>✗</span>
                Do not include unnecessary personal details (e.g., marital status).
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}