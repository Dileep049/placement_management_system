'use client';

import { useState } from 'react';

const mockCompanies = [
  { id: 1, name: 'Google', sector: 'Product / IT', package: '24 LPA', location: 'Hyderabad / Bangalore', status: 'Active recruiter' },
  { id: 2, name: 'Microsoft', sector: 'Cloud & Software', package: '22 LPA', location: 'Hyderabad', status: 'Active recruiter' },
  { id: 3, name: 'Amazon', sector: 'E-Commerce / AWS', package: '28 LPA', location: 'PAN India', status: 'Drive Scheduled' },
  { id: 4, name: 'TCS Digital', sector: 'IT Services', package: '7.5 LPA', location: 'PAN India', status: 'Registration Open' },
  { id: 5, name: 'Infosys Power Programmer', sector: 'Software', package: '9.5 LPA', location: 'Bangalore', status: 'Shortlisting' },
];

export default function AdminCompaniesPage() {
  const [companies] = useState(mockCompanies);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Partner Companies</h1>
          <p className="text-slate-400 text-sm mt-0.5">Manage recruiting corporate partners and company profiles</p>
        </div>
        <button className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/30 transition">
          + Add Company
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {companies.map((c) => (
          <div key={c.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-white">{c.name}</span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {c.status}
              </span>
            </div>
            <div className="text-xs text-slate-400 space-y-1">
              <p><strong className="text-slate-300">Sector:</strong> {c.sector}</p>
              <p><strong className="text-slate-300">Package Range:</strong> <span className="text-emerald-400 font-semibold">{c.package}</span></p>
              <p><strong className="text-slate-300">Locations:</strong> {c.location}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}