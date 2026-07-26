'use client';

import { useState } from 'react';
import { FileText, Upload, CheckCircle2, Clock } from 'lucide-react';

export default function StudentResumePage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6 font-sans">
      <div className="bg-slate-900/70 backdrop-blur-xl p-6 rounded-2xl border border-slate-800 shadow-xl">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <FileText className="w-6 h-6 text-blue-400" />
          <span>Resume Management</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">Upload and submit your resume link for admin review and placement drive applications.</p>
      </div>

      <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-xl space-y-6">
        <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 mx-auto">
            <Upload className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Upload / Update Resume URL</h3>
            <p className="text-xs text-slate-400 mt-1">Provide a public Google Drive or Cloud link to your PDF resume</p>
          </div>

          <div className="max-w-md mx-auto flex gap-2">
            <input
              type="url"
              placeholder="https://drive.google.com/file/d/your-resume.pdf"
              className="flex-1 bg-slate-900 border border-slate-800 focus:border-blue-500 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500"
            />
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-xl transition-all">
              Save Link
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}