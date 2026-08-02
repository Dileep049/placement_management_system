'use client';

import { useState, useEffect } from 'react';
import {
  FileText,
  Search,
  X,
  Loader2,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  History,
  Download,
  Eye,
  MessageSquare,
  Sparkles,
  ArrowRight,
  GitCompare,
} from 'lucide-react';

export default function AdminResumeReviewPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Review Modal State
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [selectedReview, setSelectedReview] = useState(null);

  // Form input for feedback
  const [feedbackText, setFeedbackText] = useState('');
  const [reviewScore, setReviewScore] = useState(85);
  const [actionLoading, setActionLoading] = useState(false);

  // Preset feedback comments
  const presetComments = [
    'Improve Objective',
    'Add Internship',
    'Increase ATS Keywords',
    'Add Projects',
    'Reduce Resume to One Page',
    'Improve Skills Section',
  ];

  const fetchReviews = async () => {
    try {
      const res = await fetch('/api/admin/resume');
      const data = await res.json();
      if (data.success) setReviews(data.reviews || []);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const openReviewModal = (review) => {
    setSelectedReview(review);
    setFeedbackText(review.feedback || '');
    setReviewScore(review.score || 85);
    setIsReviewModalOpen(true);
  };

  const openCompareModal = (review) => {
    setSelectedReview(review);
    setIsCompareModalOpen(true);
  };

  const handleApplyPreset = (comment) => {
    setFeedbackText((prev) => (prev ? `${prev}. ${comment}` : comment));
  };

  const handleUpdateStatus = async (newStatus) => {
    if (!selectedReview?._id) return;
    setActionLoading(true);

    try {
      const res = await fetch('/api/admin/resume', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: selectedReview._id,
          status: newStatus,
          feedback: feedbackText,
          score: reviewScore,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setIsReviewModalOpen(false);
        fetchReviews();
      } else {
        alert(data.message || 'Failed to update resume review status');
      }
      setActionLoading(false);
    } catch (err) {
      console.error(err);
      setActionLoading(false);
    }
  };

  const filteredReviews = reviews.filter((r) => {
    const q = searchTerm.toLowerCase();
    const matchQuery = (r.studentName || '').toLowerCase().includes(q) || (r.studentEmail || '').toLowerCase().includes(q);
    const matchStatus = statusFilter ? r.status === statusFilter : true;
    return matchQuery && matchStatus;
  });

  return (
    <div className="space-y-6 font-sans">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800 backdrop-blur-xl shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-rose-400 uppercase tracking-wider mb-1">
            <FileText className="w-4 h-4" />
            <span>Resume Review & Versioning System</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">Candidate Resume Approvals</h1>
          <p className="text-xs text-slate-400 mt-0.5">Evaluate student resumes, apply ATS feedback presets, approve/reject submissions, and inspect version history diffs</p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 bg-slate-950/80 px-3.5 py-2 rounded-xl border border-slate-800">
          <Sparkles className="w-4 h-4 text-rose-400" />
          <span>ATS Evaluation Engine</span>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative max-w-md w-full">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search candidate name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900/90 border border-slate-800 focus:border-rose-500 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none transition"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          {['', 'Pending', 'Changes Requested', 'Approved', 'Rejected'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap ${
                statusFilter === st ? 'bg-rose-600 text-white shadow-md' : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {st === '' ? 'All Reviews' : st}
            </button>
          ))}
        </div>
      </div>

      {/* Reviews Table */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl backdrop-blur-xl">
        {loading ? (
          <div className="p-12 text-center text-slate-400 flex flex-col items-center gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-rose-500" />
            <span className="text-xs font-semibold">Loading Resume Submissions...</span>
          </div>
        ) : filteredReviews.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-xs">
            No resume review submissions matching criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950/80 border-b border-slate-800 uppercase text-[10px] text-slate-400 font-bold tracking-wider">
                <tr>
                  <th className="py-3.5 px-4">Student Candidate</th>
                  <th className="py-3.5 px-4">Current Version</th>
                  <th className="py-3.5 px-4">ATS Score</th>
                  <th className="py-3.5 px-4">Review Status</th>
                  <th className="py-3.5 px-4">Last Updated</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filteredReviews.map((rev) => (
                  <tr key={rev._id} className="hover:bg-slate-800/40 transition">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-white text-xs">{rev.studentName}</div>
                      <div className="text-[11px] text-slate-400">{rev.studentEmail || 'student@college.edu'}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-slate-300 font-mono text-[11px]">
                        v{rev.currentVersion || rev.versions?.length || 1}.0
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-rose-400">{rev.score || 85}/100</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                          rev.status === 'Approved'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : rev.status === 'Rejected'
                            ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                            : rev.status === 'Changes Requested'
                            ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                            : 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                        }`}
                      >
                        {rev.status || 'Pending'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-400">
                      {new Date(rev.updatedAt || Date.now()).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openCompareModal(rev)}
                          title="Version History & Compare Diff"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition"
                        >
                          <GitCompare className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openReviewModal(rev)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white font-semibold transition"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Review</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* MODAL 1: REVIEW & PRESETS MODAL */}
      {isReviewModalOpen && selectedReview && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">Evaluate Candidate Resume</h3>
                <p className="text-xs text-slate-400">{selectedReview.studentName} &bull; {selectedReview.studentEmail}</p>
              </div>
              <button onClick={() => setIsReviewModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Resume Preview & Download Bar */}
            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-rose-400" />
                <span className="font-semibold text-white">Resume Document (v{selectedReview.currentVersion || 1})</span>
              </div>
              <a
                href={selectedReview.resumeUrl || '#'}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-rose-400 hover:underline font-bold"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            </div>

            {/* Preset Recommendation Chips */}
            <div>
              <label className="block text-slate-400 text-xs font-bold mb-2">Quick Recommendation Presets:</label>
              <div className="flex flex-wrap gap-1.5">
                {presetComments.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleApplyPreset(preset)}
                    className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 hover:border-rose-500 text-slate-300 hover:text-white text-[11px] font-medium transition"
                  >
                    + {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Review Feedback Textarea */}
            <div>
              <label className="block text-slate-300 text-xs font-semibold mb-1">Detailed Review Comments</label>
              <textarea
                rows={4}
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="Enter feedback for student revision..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-rose-500"
              />
            </div>

            {/* ATS Score Slider */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-semibold">ATS Compatibility Score:</span>
                <strong className="text-rose-400 font-bold">{reviewScore}/100</strong>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={reviewScore}
                onChange={(e) => setReviewScore(Number(e.target.value))}
                className="w-full accent-rose-500 cursor-pointer"
              />
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                disabled={actionLoading}
                onClick={() => handleUpdateStatus('Changes Requested')}
                className="py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition inline-flex items-center justify-center gap-1"
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Request Changes</span>
              </button>

              <button
                type="button"
                disabled={actionLoading}
                onClick={() => handleUpdateStatus('Rejected')}
                className="py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition inline-flex items-center justify-center gap-1"
              >
                <XCircle className="w-3.5 h-3.5" />
                <span>Reject</span>
              </button>

              <button
                type="button"
                disabled={actionLoading}
                onClick={() => handleUpdateStatus('Approved')}
                className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition inline-flex items-center justify-center gap-1"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Approve</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: VERSION HISTORY & SIDE-BY-SIDE COMPARISON */}
      {isCompareModalOpen && selectedReview && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <GitCompare className="w-5 h-5 text-cyan-400" />
                <h3 className="text-base font-bold text-white">Resume Version History & Comparison</h3>
              </div>
              <button onClick={() => setIsCompareModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-white">{selectedReview.studentName}</div>
                  <div className="text-[10px] text-slate-400">Total Versions: {selectedReview.versions?.length || 1}</div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 font-bold border border-cyan-500/20 text-[10px]">
                  Current Active: v{selectedReview.currentVersion || 1}.0
                </span>
              </div>

              {/* Version History List */}
              <div className="space-y-2">
                <label className="block text-slate-400 text-xs font-bold">Revision Log:</label>
                {(selectedReview.versions && selectedReview.versions.length > 0
                  ? selectedReview.versions
                  : [
                      { version: 1, feedback: 'Initial submission for placement review', status: selectedReview.status, createdAt: selectedReview.updatedAt },
                    ]
                ).map((v, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 flex items-start justify-between text-xs gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-cyan-400">v{v.version || idx + 1}.0</span>
                        <span className="text-[10px] text-slate-500">{new Date(v.createdAt || Date.now()).toLocaleString()}</span>
                      </div>
                      <p className="text-slate-300 text-xs">{v.feedback || 'Review feedback recorded'}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-900 border border-slate-800 text-slate-300 shrink-0">
                      {v.status || 'Reviewed'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-slate-800 text-xs">
              <button onClick={() => setIsCompareModalOpen(false)} className="px-4 py-2 rounded-xl bg-slate-800 text-white font-semibold">
                Close Diff View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}