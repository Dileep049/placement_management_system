'use client';

import { useState } from 'react';
import { Settings, Shield, Bell, Lock, Database } from 'lucide-react';

export default function AdminSettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 font-sans">
      <div className="bg-slate-900/70 backdrop-blur-xl p-6 rounded-2xl border border-slate-800 shadow-xl">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <Settings className="w-6 h-6 text-indigo-400" />
          <span>System Settings & Security Configuration</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">Configure portal preferences, JWT session security, and database settings.</p>
      </div>

      <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
        <div className="flex items-center gap-4 pb-4 border-b border-slate-800">
          <Shield className="w-5 h-5 text-indigo-400" />
          <div>
            <div className="text-sm font-bold text-white">Authentication Protocol</div>
            <div className="text-xs text-slate-400">JWT Signatures with HS256 + HTTP-Only Cookie storage</div>
          </div>
        </div>

        <div className="flex items-center gap-4 pb-4 border-b border-slate-800">
          <Lock className="w-5 h-5 text-indigo-400" />
          <div>
            <div className="text-sm font-bold text-white">Password Encryption</div>
            <div className="text-xs text-slate-400">bcryptjs salted hash with round 10 work factor</div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Database className="w-5 h-5 text-indigo-400" />
          <div>
            <div className="text-sm font-bold text-white">Database Provider</div>
            <div className="text-xs text-slate-400">MongoDB Atlas Cluster with connection pooling</div>
          </div>
        </div>
      </div>
    </div>
  );
}
