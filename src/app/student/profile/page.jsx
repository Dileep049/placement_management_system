'use client';

import { useState, useEffect } from 'react';
import {
  User,
  Mail,
  Lock,
  Phone,
  GraduationCap,
  Code,
  Globe,
  FileText,
  Save,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MapPin,
  Github,
  Linkedin,
  ShieldAlert,
} from 'lucide-react';

export default function StudentProfilePage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });

  const [student, setStudent] = useState({
    name: '',
    email: '',
    rollNo: '',
    department: '',
    year: '',
    phoneNumber: '',
    cgpa: 8.0,
    skills: [],
    address: '',
    github: '',
    linkedin: '',
    portfolio: '',
    photoUrl: '',
    resumeUrl: '',
  });

  const [skillsInput, setSkillsInput] = useState('');

  useEffect(() => {
    fetch('/api/student/profile')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.student) {
          setStudent(data.student);
          setSkillsInput(Array.isArray(data.student.skills) ? data.student.skills.join(', ') : data.student.skills || '');
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg({ type: '', text: '' });

    try {
      const res = await fetch('/api/student/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: student.name,
          phoneNumber: student.phoneNumber,
          skills: skillsInput,
          address: student.address,
          github: student.github,
          linkedin: student.linkedin,
          portfolio: student.portfolio,
          photoUrl: student.photoUrl,
          resumeUrl: student.resumeUrl,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setMsg({ type: 'success', text: 'Profile updated successfully!' });
        if (data.student) setStudent(data.student);
      } else {
        setMsg({ type: 'error', text: data.message || 'Failed to update profile' });
      }
      setSaving(false);
    } catch (err) {
      console.error(err);
      setMsg({ type: 'error', text: 'Server connection error' });
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
        <span className="text-sm font-medium">Loading Candidate Profile...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 font-sans max-w-4xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800 backdrop-blur-xl shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">
            <User className="w-4 h-4" />
            <span>Candidate Profile Settings</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">Student Personal Portfolio</h1>
          <p className="text-xs text-slate-400 mt-0.5">Manage contact info, skills, portfolio links, and resume. Academic credentials are managed exclusively by TPO Admin.</p>
        </div>

        <button
          onClick={handleSaveProfile}
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/25 transition disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>Save Profile</span>
        </button>
      </div>

      {msg.text && (
        <div
          className={`p-4 rounded-xl text-xs font-semibold flex items-center gap-2.5 border ${
            msg.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
          }`}
        >
          {msg.type === 'success' ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
          <span>{msg.text}</span>
        </div>
      )}

      <form onSubmit={handleSaveProfile} className="space-y-6">
        {/* SECTION 1: ADMIN-LOCKED CREDENTIALS */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>Official Academic Record (Admin Managed Only)</span>
            </h2>
            <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
              Read Only
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-slate-500 font-semibold block mb-1">Roll Number</span>
              <div className="font-mono text-white font-bold">{student.rollNo || 'N/A'}</div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-slate-500 font-semibold block mb-1">Branch / Department</span>
              <div className="text-white font-bold">{student.department || student.branch || 'CSE'}</div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-slate-500 font-semibold block mb-1">Academic Year</span>
              <div className="text-white font-bold">{student.year || '4th Year'}</div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
              <span className="text-slate-500 font-semibold block mb-1">College Email</span>
              <div className="text-blue-400 font-bold truncate">{student.email}</div>
            </div>
          </div>
        </div>

        {/* SECTION 2: EDITABLE CANDIDATE DETAILS */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <User className="w-4 h-4 text-blue-400" />
            <span>Personal Info & Contact</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Full Student Name</label>
              <input
                type="text"
                value={student.name}
                onChange={(e) => setStudent({ ...student, name: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Phone Number</label>
              <input
                type="text"
                value={student.phoneNumber}
                onChange={(e) => setStudent({ ...student, phoneNumber: e.target.value })}
                placeholder="+91 9876543210"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 text-xs font-semibold mb-1">Technical Skills (comma separated)</label>
            <input
              type="text"
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
              placeholder="Java, Python, React.js, Node.js, SQL, Data Structures"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-slate-300 text-xs font-semibold mb-1">Residential Address</label>
            <textarea
              rows={2}
              value={student.address || ''}
              onChange={(e) => setStudent({ ...student, address: e.target.value })}
              placeholder="Street address, city, pin code..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* SECTION 3: PORTFOLIO & SOCIAL LINKS */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <Globe className="w-4 h-4 text-purple-400" />
            <span>Social Links & Portfolio</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1 flex items-center gap-1.5">
                <Github className="w-3.5 h-3.5 text-slate-400" />
                <span>GitHub URL</span>
              </label>
              <input
                type="text"
                value={student.github || ''}
                onChange={(e) => setStudent({ ...student, github: e.target.value })}
                placeholder="https://github.com/username"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1 flex items-center gap-1.5">
                <Linkedin className="w-3.5 h-3.5 text-blue-400" />
                <span>LinkedIn URL</span>
              </label>
              <input
                type="text"
                value={student.linkedin || ''}
                onChange={(e) => setStudent({ ...student, linkedin: e.target.value })}
                placeholder="https://linkedin.com/in/username"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-emerald-400" />
                <span>Personal Portfolio</span>
              </label>
              <input
                type="text"
                value={student.portfolio || ''}
                onChange={(e) => setStudent({ ...student, portfolio: e.target.value })}
                placeholder="https://myportfolio.com"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}