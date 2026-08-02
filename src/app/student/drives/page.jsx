'use client';

import { useState, useEffect } from 'react';
import {
  Briefcase,
  Search,
  X,
  Loader2,
  Calendar,
  MapPin,
  Award,
  DollarSign,
  CheckCircle,
  Clock,
  XCircle,
  Eye,
  Send,
  AlertCircle,
  Filter,
} from 'lucide-react';

export default function StudentPlacementDrivesPage() {
  const [drives, setDrives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [actionLoadingId, setActionLoadingId] = useState(null);

  // Detail Modal
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedDrive, setSelectedDrive] = useState(null);

  const fetchDrives = async () => {
    try {
      const res = await fetch('/api/student/drives');
      const data = await res.json();
      if (data.success) setDrives(data.drives || []);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDrives();
  }, []);

  const handleApply = async (driveId) => {
    setActionLoadingId(driveId);

    try {
      const res = await fetch('/api/student/drives', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ driveId }),
      });
      const data = await res.json();

      if (data.success) {
        alert(data.message || 'Successfully applied!');
        fetchDrives();
      } else {
        alert(data.message || 'Failed to apply');
      }
      setActionLoadingId(null);
    } catch (err) {
      console.error(err);
      setActionLoadingId(null);
    }
  };

  const handleWithdraw = async (driveId) => {
    if (!window.confirm('Are you sure you want to withdraw your application?')) return;
    setActionLoadingId(driveId);

    try {
      const res = await fetch(`/api/student/drives?driveId=${driveId}`, { method: 'DELETE' });
      const data = await res.json();

      if (data.success) {
        fetchDrives();
      } else {
        alert(data.message || 'Failed to withdraw application');
      }
      setActionLoadingId(null);
    } catch (err) {
      console.error(err);
      setActionLoadingId(null);
    }
  };

  const filteredDrives = drives.filter((d) => {
    const q = searchTerm.toLowerCase();
    return (
      (d.companyName || d.company || '').toLowerCase().includes(q) ||
      (d.jobRole || d.role || '').toLowerCase().includes(q) ||
      (d.location || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 font-sans">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800 backdrop-blur-xl shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">
            <Briefcase className="w-4 h-4" />
            <span>Campus Placement Drives</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">Active Recruitment Drives</h1>
          <p className="text-xs text-slate-400 mt-0.5">Explore active company drives posted by TPO, review eligibility criteria, submit applications, and track application status</p>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search by Company, Role, or Location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-slate-900/90 border border-slate-800 focus:border-blue-500 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none transition"
        />
      </div>

      {/* Drives Grid */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
          <span className="text-xs font-semibold">Loading Recruitment Drives...</span>
        </div>
      ) : filteredDrives.length === 0 ? (
        <div className="p-12 text-center text-slate-500 text-xs bg-slate-900/50 rounded-2xl border border-slate-800">
          No active placement drives found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDrives.map((drive) => {
            const isApplying = actionLoadingId === drive._id;
            return (
              <div
                key={drive._id}
                className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 transition-all shadow-xl backdrop-blur-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider bg-blue-500/10 px-2.5 py-0.5 rounded-full border border-blue-500/20">
                        {drive.companyName || drive.company}
                      </span>
                      <h3 className="text-base font-bold text-white mt-1.5">{drive.jobRole || drive.role}</h3>
                    </div>
                    {drive.hasApplied ? (
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                          drive.myApplicationStatus === 'Selected'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : drive.myApplicationStatus === 'Shortlisted'
                            ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                            : drive.myApplicationStatus === 'Rejected'
                            ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                            : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                        }`}
                      >
                        {drive.myApplicationStatus || 'Applied'}
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-800 text-slate-400 border border-slate-700">
                        Not Applied
                      </span>
                    )}
                  </div>

                  <div className="space-y-2 text-xs text-slate-300 my-4">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>CTC Package: <strong className="text-white">{drive.package}</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>Location: {drive.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span>Eligibility: {drive.eligibility} (Min {drive.minCgpa || '7.0'} CGPA)</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
                  <button
                    onClick={() => {
                      setSelectedDrive(drive);
                      setIsViewModalOpen(true);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition"
                  >
                    <Eye className="w-3.5 h-3.5 text-blue-400" />
                    <span>View Eligibility</span>
                  </button>

                  {drive.hasApplied ? (
                    <button
                      onClick={() => handleWithdraw(drive._id)}
                      disabled={isApplying}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-rose-400 text-xs font-semibold border border-rose-500/30 transition disabled:opacity-50"
                    >
                      Withdraw
                    </button>
                  ) : (
                    <button
                      onClick={() => handleApply(drive._id)}
                      disabled={isApplying}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/20 transition disabled:opacity-50"
                    >
                      {isApplying && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      <Send className="w-3.5 h-3.5" />
                      <span>Apply</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MODAL: VIEW DRIVE DETAILS */}
      {isViewModalOpen && selectedDrive && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">{selectedDrive.jobRole || selectedDrive.role}</h3>
                <p className="text-xs text-blue-400 font-semibold">{selectedDrive.companyName || selectedDrive.company}</p>
              </div>
              <button onClick={() => setIsViewModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div><span className="text-slate-500 font-bold">Package Offered:</span> <strong className="text-emerald-400">{selectedDrive.package}</strong></div>
                <div><span className="text-slate-500 font-bold">Minimum CGPA Required:</span> <span className="text-purple-400 font-bold">{selectedDrive.minCgpa || '7.0'}</span></div>
                <div><span className="text-slate-500 font-bold">Degree / Branch:</span> <span>{selectedDrive.eligibility}</span></div>
                <div><span className="text-slate-500 font-bold">Drive Date:</span> <span>{selectedDrive.driveDate ? new Date(selectedDrive.driveDate).toLocaleDateString() : 'TBA'}</span></div>
              </div>

              {selectedDrive.description && (
                <div>
                  <span className="text-slate-400 font-bold block mb-1">Drive Description:</span>
                  <p className="text-slate-300 leading-relaxed">{selectedDrive.description}</p>
                </div>
              )}
            </div>

            <div className="flex justify-end pt-3 border-t border-slate-800">
              <button onClick={() => setIsViewModalOpen(false)} className="px-4 py-2 rounded-xl bg-slate-800 text-white text-xs font-semibold">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}