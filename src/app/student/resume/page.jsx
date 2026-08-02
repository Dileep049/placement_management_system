'use client';

import { useState, useEffect } from 'react';
import {
  FileText,
  Upload,
  Download,
  Eye,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Loader2,
  MessageSquare,
  Sparkles,
  History,
} from 'lucide-react';

export default function StudentResumePage() {
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [resumeUrlInput, setResumeUrlInput] = useState('');
  const [msg, setMsg] = useState({ type: '', text: '' });

  const fetchReview = async () => {
    try {
      const res = await fetch('/api/student/resume');
      const data = await res.json();
      if (data.success) {
        setReview(data.review || null);
        if (data.review?.resumeUrl) setResumeUrlInput(data.review.resumeUrl);
      }
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReview();
  }, []);

  const handleUploadResume = async (e) => {
    e.preventDefault();
    if (!resumeUrlInput.trim()) return;

    setUploading(true);
    setMsg({ type: '', text: '' });

    try {
      const res = await fetch('/api/student/resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeUrl: resumeUrlInput.trim() }),
      });

      const data = await res.json();
      setUploading(false);

      if (data.success) {
        setMsg({ type: 'success', text: 'Resume submitted to Admin for review!' });
        fetchReview();
      } else {
        setMsg({ type: 'error', text: data.message || 'Upload failed' });
      }
    } catch (err) {
      console.error(err);
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin text-rose-500" />
        <span className="text-sm font-medium">Checking Resume Review Status...</span>
      </div>
    );
  }

  const status = review?.status || 'Pending';

  return (
    <div className="space-y-6 font-sans max-w-4xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800 backdrop-blur-xl shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-rose-400 uppercase tracking-wider mb-1">
            <FileText className="w-4 h-4" />
            <span>Resume Review & Versioning</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">Student Resume Portal</h1>
          <p className="text-xs text-slate-400 mt-0.5">Submit your resume for TPO evaluation, view feedback presets, and upload revised versions for side-by-side comparison</p>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold border ${
              status === 'Approved'
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                : status === 'Rejected'
                ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                : status === 'Changes Requested'
                ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                : 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
            }`}
          >
            Status: {status}
          </span>
        </div>
      </div>

      {msg.text && (
        <div
          className={`p-4 rounded-xl text-xs font-semibold flex items-center gap-2.5 border ${
            msg.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
          }`}
        >
          {msg.type === 'success' ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
          <span>{msg.text}</span>
        </div>
      )}

      {/* ADMIN FEEDBACK BANNER (IF CHANGES REQUESTED) */}
      {status === 'Changes Requested' && (
        <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 space-y-2">
          <div className="flex items-center gap-2 font-bold text-xs">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span>Admin Reviewer Requested Resume Changes</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-300">
            <strong>Feedback Comment:</strong> "{review?.feedback || 'Please update your ATS keywords and objective statement.'}"
          </p>
          <div className="text-[11px] text-amber-400 italic">Please upload an updated resume document link below to submit Version {(review?.currentVersion || 1) + 1}.0</div>
        </div>
      )}

      {/* UPLOAD FORM */}
      <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl space-y-4">
        <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
          <Upload className="w-4 h-4 text-rose-400" />
          <span>Upload / Replace Resume Document</span>
        </h2>

        <form onSubmit={handleUploadResume} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Google Drive / Cloud Resume PDF Link</label>
            <input
              type="text"
              required
              value={resumeUrlInput}
              onChange={(e) => setResumeUrlInput(e.target.value)}
              placeholder="https://drive.google.com/file/d/..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-rose-500 font-mono"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={uploading}
              className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-600/20 transition inline-flex items-center gap-2"
            >
              {uploading && <Loader2 className="w-4 h-4 animate-spin" />}
              <Upload className="w-4 h-4" />
              <span>Submit Resume for Review</span>
            </button>
          </div>
        </form>
      </div>

      {/* REVISION HISTORY LOG */}
      {review?.versions && review.versions.length > 0 && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <History className="w-4 h-4 text-cyan-400" />
            <span>My Resume Version History</span>
          </h2>

          <div className="space-y-2">
            {review.versions.map((ver, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-xs">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-rose-400">v{ver.version || idx + 1}.0</span>
                    <span className="text-[10px] text-slate-500">{new Date(ver.createdAt || Date.now()).toLocaleDateString()}</span>
                  </div>
                  <div className="text-slate-300 text-xs">{ver.feedback || 'Revision logged'}</div>
                </div>

                <a
                  href={ver.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-rose-400 hover:underline font-bold text-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>View PDF</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}