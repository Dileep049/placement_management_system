'use client';

import { useState, useEffect } from 'react';
import {
  Settings,
  User,
  Building,
  Mail,
  Lock,
  Phone,
  Database,
  Moon,
  Sun,
  Save,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw,
  Download,
  ShieldCheck,
} from 'lucide-react';

import { useTheme } from '@/context/ThemeContext';

export default function AdminSettingsPage() {
  const { theme: currentTheme, toggleTheme } = useTheme();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState({ type: '', text: '' });

  // Admin Profile State
  const [profile, setProfile] = useState({
    name: 'Administrator',
    email: 'admin@college.edu',
    phone: '+91 9876543210',
    currentPassword: '',
    newPassword: '',
  });

  // College & System Settings State
  const [college, setCollege] = useState({
    collegeName: 'Institute of Engineering & Technology',
    logoUrl: '',
    placementOfficer: 'Dr. A. K. Sharma (Head TPO)',
    smtpEmail: 'tpo@institution.edu',
    theme: 'dark',
  });

  useEffect(() => {
    fetch('/api/admin/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          if (data.admin) {
            setProfile((prev) => ({
              ...prev,
              name: data.admin.name || prev.name,
              email: data.admin.email || prev.email,
              phone: data.admin.phone || prev.phone,
            }));
          }
          if (data.settings) {
            setCollege((prev) => ({
              ...prev,
              collegeName: data.settings.collegeName || prev.collegeName,
              placementOfficer: data.settings.placementOfficer || prev.placementOfficer,
              smtpEmail: data.settings.smtpEmail || prev.smtpEmail,
              theme: data.settings.theme || prev.theme,
            }));
          }
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg({ type: '', text: '' });

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          adminName: profile.name,
          adminEmail: profile.email,
          adminPhone: profile.phone,
          currentPassword: profile.currentPassword,
          newPassword: profile.newPassword,
          collegeName: college.collegeName,
          placementOfficer: college.placementOfficer,
          smtpEmail: college.smtpEmail,
          theme: college.theme,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setMsg({ type: 'success', text: 'Settings updated successfully!' });
        setProfile((prev) => ({ ...prev, currentPassword: '', newPassword: '' }));
      } else {
        setMsg({ type: 'error', text: data.message || 'Failed to update settings' });
      }
      setSaving(false);
    } catch (err) {
      console.error(err);
      setMsg({ type: 'error', text: 'Server connection error' });
      setSaving(false);
    }
  };

  const handleDatabaseAction = async (actionType) => {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: actionType }),
      });
      const data = await res.json();
      if (data.success) {
        setMsg({ type: 'success', text: data.message });
      } else {
        setMsg({ type: 'error', text: data.message });
      }
      setSaving(false);
    } catch (err) {
      console.error(err);
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="text-sm font-medium">Loading Institutional Configurations...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 font-sans max-w-4xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800 backdrop-blur-xl shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">
            <Settings className="w-4 h-4" />
            <span>Portal Control Settings</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">System & Profile Configurations</h1>
          <p className="text-xs text-slate-400 mt-0.5">Manage administrator credentials, college branding, theme preferences, and database backup routines</p>
        </div>

        <button
          onClick={handleSaveSettings}
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 transition disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>Save Changes</span>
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

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* Section 1: Admin Profile */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <User className="w-4 h-4 text-indigo-400" />
            <span>Administrator Profile & Credentials</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Admin Name</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Official Email ID</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Contact Phone</label>
              <input
                type="text"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800/60 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Current Password (if changing)</label>
              <input
                type="password"
                value={profile.currentPassword}
                onChange={(e) => setProfile({ ...profile, currentPassword: e.target.value })}
                placeholder="Enter current password"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">New Password</label>
              <input
                type="password"
                value={profile.newPassword}
                onChange={(e) => setProfile({ ...profile, newPassword: e.target.value })}
                placeholder="Enter new password"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Section 2: College Settings & Theme */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <Building className="w-4 h-4 text-amber-400" />
            <span>College & System Branding</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">College / Institute Name</label>
              <input
                type="text"
                value={college.collegeName}
                onChange={(e) => setCollege({ ...college, collegeName: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Placement Officer Designation</label>
              <input
                type="text"
                value={college.placementOfficer}
                onChange={(e) => setCollege({ ...college, placementOfficer: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">SMTP Notification Email</label>
              <input
                type="email"
                value={college.smtpEmail}
                onChange={(e) => setCollege({ ...college, smtpEmail: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Portal Theme Mode</label>
              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setCollege({ ...college, theme: 'dark' });
                    toggleTheme('dark');
                  }}
                  className={`flex-1 py-2 px-3 rounded-xl border font-semibold flex items-center justify-center gap-2 transition ${
                    currentTheme === 'dark'
                      ? 'bg-indigo-600/20 border-indigo-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <Moon className="w-4 h-4 text-indigo-400" />
                  <span>Dark Mode</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCollege({ ...college, theme: 'light' });
                    toggleTheme('light');
                  }}
                  className={`flex-1 py-2 px-3 rounded-xl border font-semibold flex items-center justify-center gap-2 transition ${
                    currentTheme === 'light'
                      ? 'bg-amber-600/20 border-amber-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>Light Mode</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Database Utilities */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-xl space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <Database className="w-4 h-4 text-cyan-400" />
            <span>Database Backup & Recovery Utilities</span>
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div>
              <div className="text-xs font-bold text-white">Create Full Database Backup</div>
              <p className="text-[11px] text-slate-400 mt-0.5">Export MongoDB collections schema and candidate records into JSON format</p>
            </div>
            <button
              type="button"
              onClick={() => handleDatabaseAction('backup')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Backup Database</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div>
              <div className="text-xs font-bold text-white">Restore Database Checkpoint</div>
              <p className="text-[11px] text-slate-400 mt-0.5">Revert system state to the latest saved database checkpoint</p>
            </div>
            <button
              type="button"
              onClick={() => handleDatabaseAction('restore')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition shrink-0"
            >
              <RefreshCw className="w-4 h-4 text-slate-400" />
              <span>Restore Database</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
