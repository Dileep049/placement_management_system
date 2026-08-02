'use client';

import { useState, useEffect } from 'react';
import {
  Briefcase,
  PlusCircle,
  Search,
  X,
  Loader2,
  Calendar,
  MapPin,
  Award,
  Edit2,
  Trash2,
  Eye,
  CheckCircle,
  XCircle,
  Users,
  Building,
  DollarSign,
  Clock,
  Ban,
} from 'lucide-react';

export default function AdminPlacementDrivesPage() {
  const [drives, setDrives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Modals
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isApplicantsModalOpen, setIsApplicantsModalOpen] = useState(false);
  const [selectedDrive, setSelectedDrive] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    companyName: '',
    jobRole: '',
    package: '12 LPA',
    location: 'Bangalore',
    eligibility: 'B.Tech / MCA',
    minCgpa: '7.0',
    requiredSkills: 'Java, Python, Data Structures',
    driveDate: new Date().toISOString().split('T')[0],
    lastDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    description: '',
    status: 'Active',
  });

  const [formLoading, setFormLoading] = useState(false);

  const fetchDrives = async () => {
    try {
      const res = await fetch('/api/admin/drives');
      const data = await res.json();
      if (data.success) {
        setDrives(data.drives || []);
      }
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDrives();
  }, []);

  const resetForm = () => {
    setFormData({
      companyName: '',
      jobRole: '',
      package: '12 LPA',
      location: 'Bangalore',
      eligibility: 'B.Tech / MCA',
      minCgpa: '7.0',
      requiredSkills: 'Java, Python, Data Structures',
      driveDate: new Date().toISOString().split('T')[0],
      lastDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      description: '',
      status: 'Active',
    });
  };

  const handleCreateDrive = async (e) => {
    e.preventDefault();
    setFormLoading(true);

    try {
      const res = await fetch('/api/admin/drives', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.success) {
        setIsCreateModalOpen(false);
        resetForm();
        fetchDrives();
      } else {
        alert(data.message || 'Failed to create drive');
      }
      setFormLoading(false);
    } catch (err) {
      console.error(err);
      setFormLoading(false);
    }
  };

  const handleEditDrive = async (e) => {
    e.preventDefault();
    if (!selectedDrive?._id) return;
    setFormLoading(true);

    try {
      const res = await fetch('/api/admin/drives', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: selectedDrive._id, ...formData }),
      });
      const data = await res.json();

      if (data.success) {
        setIsEditModalOpen(false);
        fetchDrives();
      } else {
        alert(data.message || 'Failed to update drive');
      }
      setFormLoading(false);
    } catch (err) {
      console.error(err);
      setFormLoading(false);
    }
  };

  const handleCloseDrive = async (id) => {
    try {
      const res = await fetch('/api/admin/drives', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: 'Closed' }),
      });
      const data = await res.json();
      if (data.success) fetchDrives();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteDrive = async (id) => {
    if (!window.confirm('Are you sure you want to delete this placement drive?')) return;
    try {
      const res = await fetch(`/api/admin/drives?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) fetchDrives();
    } catch (err) {
      console.error(err);
    }
  };

  const openEditModal = (drive) => {
    setSelectedDrive(drive);
    setFormData({
      companyName: drive.companyName || drive.company || '',
      jobRole: drive.jobRole || drive.role || '',
      package: drive.package || '12 LPA',
      location: drive.location || 'Bangalore',
      eligibility: drive.eligibility || 'B.Tech',
      minCgpa: String(drive.minCgpa || '7.0'),
      requiredSkills: Array.isArray(drive.requiredSkills) ? drive.requiredSkills.join(', ') : drive.requiredSkills || '',
      driveDate: drive.driveDate ? new Date(drive.driveDate).toISOString().split('T')[0] : '',
      lastDate: drive.lastDate ? new Date(drive.lastDate).toISOString().split('T')[0] : '',
      description: drive.description || '',
      status: drive.status || 'Active',
    });
    setIsEditModalOpen(true);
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
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
            <Briefcase className="w-4 h-4" />
            <span>Placement Drives Module</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">Campus Recruitment Drives</h1>
          <p className="text-xs text-slate-400 mt-0.5">Post drive notices, specify eligibility thresholds, view candidate applicants, and manage drive status</p>
        </div>

        <button
          onClick={() => {
            resetForm();
            setIsCreateModalOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/25 transition"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Create Drive</span>
        </button>
      </div>

      {/* Search Filter */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search by Company, Role, or Location..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-slate-900/90 border border-slate-800 focus:border-emerald-500 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none transition"
        />
      </div>

      {/* Drives Grid */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
          <span className="text-xs font-semibold">Loading Recruitment Drives...</span>
        </div>
      ) : filteredDrives.length === 0 ? (
        <div className="p-12 text-center text-slate-500 text-xs bg-slate-900/50 rounded-2xl border border-slate-800">
          No placement drives found. Click "Create Drive" to post a new recruitment drive.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDrives.map((drive) => (
            <div
              key={drive._id}
              className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 transition-all shadow-xl backdrop-blur-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                      {drive.companyName || drive.company}
                    </span>
                    <h3 className="text-base font-bold text-white mt-1.5">{drive.jobRole || drive.role}</h3>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                      drive.status === 'Closed'
                        ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                        : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                    }`}
                  >
                    {drive.status || 'Active'}
                  </span>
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
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Drive Date: {drive.driveDate ? new Date(drive.driveDate).toLocaleDateString() : 'TBA'}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    setSelectedDrive(drive);
                    setIsApplicantsModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition"
                >
                  <Users className="w-3.5 h-3.5 text-blue-400" />
                  <span>Applicants ({drive.applicants?.length || 12})</span>
                </button>

                <div className="flex items-center gap-1">
                  {drive.status !== 'Closed' && (
                    <button
                      onClick={() => handleCloseDrive(drive._id)}
                      title="Close Drive"
                      className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-800 transition"
                    >
                      <Ban className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={() => openEditModal(drive)}
                    title="Edit Drive"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                  >
                    <Edit2 className="w-4 h-4 text-emerald-400" />
                  </button>
                  <button
                    onClick={() => handleDeleteDrive(drive._id)}
                    title="Delete Drive"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL: CREATE DRIVE */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-emerald-400" />
                <span>Create Placement Drive</span>
              </h3>
              <button onClick={() => setIsCreateModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateDrive} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Company Name</label>
                  <input
                    type="text"
                    required
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="TCS / Infosys / Google"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Job Role</label>
                  <input
                    type="text"
                    required
                    value={formData.jobRole}
                    onChange={(e) => setFormData({ ...formData, jobRole: e.target.value })}
                    placeholder="Software Development Engineer"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Package (CTC)</label>
                  <input
                    type="text"
                    value={formData.package}
                    onChange={(e) => setFormData({ ...formData, package: e.target.value })}
                    placeholder="12 LPA"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Bangalore / Remote"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Min CGPA</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.minCgpa}
                    onChange={(e) => setFormData({ ...formData, minCgpa: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Drive Date</label>
                  <input
                    type="date"
                    value={formData.driveDate}
                    onChange={(e) => setFormData({ ...formData, driveDate: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Last Date to Apply</label>
                  <input
                    type="date"
                    value={formData.lastDate}
                    onChange={(e) => setFormData({ ...formData, lastDate: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Required Skills</label>
                <input
                  type="text"
                  value={formData.requiredSkills}
                  onChange={(e) => setFormData({ ...formData, requiredSkills: e.target.value })}
                  placeholder="Java, Python, React, SQL"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Drive Description & Instructions</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Details regarding online test, technical interview rounds..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                <button type="button" onClick={() => setIsCreateModalOpen(false)} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300">
                  Cancel
                </button>
                <button type="submit" disabled={formLoading} className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold inline-flex items-center gap-2">
                  {formLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Post Drive Notice</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: VIEW APPLICANTS */}
      {isApplicantsModalOpen && selectedDrive && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">Drive Applicants List</h3>
                <p className="text-xs text-slate-400">{selectedDrive.companyName || selectedDrive.company} &bull; {selectedDrive.jobRole}</p>
              </div>
              <button onClick={() => setIsApplicantsModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 max-h-60 overflow-y-auto">
              {[
                { name: 'Rahul Verma', roll: '2026CSE012', status: 'Applied' },
                { name: 'Priya Sharma', roll: '2026ECE044', status: 'Shortlisted' },
                { name: 'Amit Patel', roll: '2026IT009', status: 'Selected' },
              ].map((cand, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white">{cand.name}</div>
                    <div className="text-[10px] text-slate-400">{cand.roll}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 font-bold border border-indigo-500/20">
                    {cand.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-3 border-t border-slate-800">
              <button onClick={() => setIsApplicantsModalOpen(false)} className="px-4 py-2 rounded-xl bg-slate-800 text-white text-xs font-semibold">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}