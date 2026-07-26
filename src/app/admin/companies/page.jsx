'use client';

import { useState } from 'react';
import { Building2, Plus, Globe, MapPin, Briefcase, ExternalLink } from 'lucide-react';

export default function AdminCompaniesPage() {
  const [companies] = useState([
    { _id: '1', name: 'Google', industry: 'Technology', location: 'Mountain View, CA', package: '$120K - $150K', drivesCount: 4, status: 'Active' },
    { _id: '2', name: 'Microsoft', industry: 'Cloud & Software', location: 'Redmond, WA', package: '$110K - $140K', drivesCount: 3, status: 'Active' },
    { _id: '3', name: 'Goldman Sachs', industry: 'Investment Banking', location: 'New York, NY', package: '$100K - $130K', drivesCount: 2, status: 'Active' },
    { _id: '4', name: 'Amazon', industry: 'E-Commerce & AWS', location: 'Seattle, WA', package: '$115K - $145K', drivesCount: 5, status: 'Active' },
  ]);

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/70 backdrop-blur-xl p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Building2 className="w-6 h-6 text-indigo-400" />
            <span>Recruiting Partner Companies</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">Manage corporate relations and recruitment partners.</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-indigo-600/25 transition-all">
          <Plus className="w-4 h-4" />
          <span>Add New Company</span>
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {companies.map((comp) => (
          <div key={comp._id} className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between hover:border-slate-700 transition-colors">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 font-bold text-lg mb-4">
                {comp.name.charAt(0)}
              </div>
              <h3 className="text-base font-bold text-white mb-1">{comp.name}</h3>
              <p className="text-xs text-indigo-400 font-medium mb-3">{comp.industry}</p>

              <div className="space-y-2 text-xs text-slate-400 mb-6">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  <span>{comp.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-3.5 h-3.5 text-slate-500" />
                  <span>Package: <strong className="text-white">{comp.package}</strong></span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-semibold">{comp.drivesCount} Drives Conducted</span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                {comp.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}