'use client';

import { useState, useEffect } from 'react';
import {
  User,
  Mail,
  GraduationCap,
  Building,
  Calendar,
  Phone,
  Code,
  FileText,
  Shield,
  Loader2,
  CheckCircle2,
} from 'lucide-react';

export default function StudentProfilePage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/student/profile')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.student) {
          setProfile(data.student);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
        <span className="text-sm font-medium">Fetching Profile Details...</span>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-8 text-center text-slate-400">
        Profile data not available.
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 font-sans">
      {/* Profile Header Banner */}
      <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center gap-6">
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 border-2 border-blue-400/30 flex items-center justify-center text-white font-extrabold text-3xl shadow-xl shadow-blue-600/20 shrink-0">
          {profile.name ? profile.name.charAt(0).toUpperCase() : 'S'}
        </div>
        <div className="text-center sm:text-left flex-1">
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <h1 className="text-2xl font-bold text-white">{profile.name}</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold uppercase">
              {profile.role || 'Student'}
            </span>
          </div>
          <p className="text-slate-400 text-xs mt-1 flex items-center justify-center sm:justify-start gap-2">
            <Mail className="w-3.5 h-3.5 text-slate-500" />
            <span>{profile.email}</span>
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="px-3 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-xs text-blue-300 font-medium">
              Roll No: {profile.rollNo}
            </span>
            <span className="px-3 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-xs text-slate-300 font-medium">
              {profile.department}
            </span>
          </div>
        </div>
      </div>

      {/* Information Cards Grid */}
      <div className="grid sm:grid-cols-2 gap-6">
        {/* Academic Profile */}
        <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <GraduationCap className="w-4 h-4 text-blue-400" />
            <span>Academic Information</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-1.5 border-b border-slate-800/50">
              <span className="text-slate-400">Department</span>
              <span className="text-white font-semibold">{profile.department}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800/50">
              <span className="text-slate-400">Roll Number</span>
              <span className="text-white font-semibold font-mono">{profile.rollNo}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-800/50">
              <span className="text-slate-400">Academic Year</span>
              <span className="text-white font-semibold">{profile.year}</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-slate-400">Account Role</span>
              <span className="text-emerald-400 font-semibold uppercase">{profile.role}</span>
            </div>
          </div>
        </div>

        {/* Contact & Skills */}
        <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <Code className="w-4 h-4 text-blue-400" />
            <span>Contact & Technical Skills</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-1.5 border-b border-slate-800/50">
              <span className="text-slate-400">Phone Number</span>
              <span className="text-white font-semibold">{profile.phoneNumber || 'Not provided'}</span>
            </div>

            <div>
              <span className="text-slate-400 block mb-2">Technical Skills</span>
              <div className="flex flex-wrap gap-1.5">
                {profile.skills && profile.skills.length > 0 ? (
                  profile.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[11px] font-medium"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <span className="text-slate-500 text-[11px]">No skills listed yet</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Resume Document Link */}
      <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">Student Resume File</div>
            <div className="text-[11px] text-slate-400">
              {profile.resumeUrl ? 'Resume file uploaded' : 'No resume file uploaded by Admin'}
            </div>
          </div>
        </div>
        {profile.resumeUrl ? (
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl transition-all"
          >
            View Resume
          </a>
        ) : (
          <span className="text-xs text-slate-500 italic">Not Uploaded</span>
        )}
      </div>
    </div>
  );
}