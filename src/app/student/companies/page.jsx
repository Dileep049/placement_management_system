'use client';

import { useState } from 'react';
import { Building2, MapPin, Briefcase } from 'lucide-react';

export default function StudentCompaniesPage() {
  const [companies] = useState([
    { _id: '1', name: 'Google', industry: 'Technology', location: 'Mountain View, CA', package: '$120K - $150K' },
    { _id: '2', name: 'Microsoft', industry: 'Cloud & Software', location: 'Redmond, WA', package: '$110K - $140K' },
    { _id: '3', name: 'Goldman Sachs', industry: 'Financial Services', location: 'New York, NY', package: '$100K - $130K' },
    { _id: '4', name: 'Amazon', industry: 'E-Commerce & AWS', location: 'Seattle, WA', package: '$115K - $145K' },
  ]);

  return (
    <div className="space-y-6 font-sans">
      <div className="bg-slate-900/70 backdrop-blur-xl p-6 rounded-2xl border border-slate-800 shadow-xl">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <Building2 className="w-6 h-6 text-blue-400" />
          <span>Registered Recruiting Companies</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">Explore corporate partners participating in campus recruitment.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {companies.map((comp) => (
          <div key={comp._id} className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4 hover:border-slate-700 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-300 font-bold text-lg">
              {comp.name.charAt(0)}
            </div>
            <div>
              <h3 className="text-base font-bold text-white">{comp.name}</h3>
              <p className="text-xs text-blue-400 font-medium">{comp.industry}</p>
            </div>
            <div className="space-y-1.5 text-xs text-slate-400">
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
        ))}
      </div>
    </div>
  );
}