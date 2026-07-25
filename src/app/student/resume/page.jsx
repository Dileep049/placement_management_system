'use client';

import { useState } from 'react';

export default function StudentResumePage() {
  const [uploaded, setUploaded] = useState(false);
  const [fileName, setFileName] = useState('');

  const handleFile = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
      setUploaded(true);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Resume Management</h1>
        <p className="text-slate-400 text-sm mt-0.5">Upload your updated resume for placement coordinator evaluation</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
        <div className="border-2 border-dashed border-slate-700 hover:border-emerald-500/50 p-8 rounded-2xl text-center transition">
          <span className="text-4xl block mb-2">📄</span>
          <p className="text-white font-semibold text-sm">Upload PDF Resume</p>
          <p className="text-xs text-slate-500 mt-1">Maximum file size: 5MB (Format: .pdf)</p>
          <input
            type="file"
            accept=".pdf"
            onChange={handleFile}
            className="hidden"
            id="resume-upload"
          />
          <label
            htmlFor="resume-upload"
            className="inline-block mt-4 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl cursor-pointer transition"
          >
            Select PDF File
          </label>
        </div>

        {uploaded && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm flex items-center justify-between">
            <span className="font-mono text-xs">✓ {fileName} uploaded successfully!</span>
            <span className="text-xs bg-emerald-600/20 px-2 py-1 rounded border border-emerald-500/30">Pending Admin Review</span>
          </div>
        )}
      </div>
    </div>
  );
}