'use client';

import { useState, useEffect } from 'react';
import {
  Building2,
  Search,
  X,
  Loader2,
  Globe,
  MapPin,
  DollarSign,
  Bookmark,
  Eye,
} from 'lucide-react';

export default function StudentCompaniesPage() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // View modal
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);

  const fetchCompanies = async () => {
    try {
      const res = await fetch(`/api/student/companies?search=${searchTerm}`);
      const data = await res.json();
      if (data.success) setCompanies(data.companies || []);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, [searchTerm]);

  const toggleBookmark = async (company) => {
    try {
      const res = await fetch('/api/student/bookmarks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetType: 'company',
          targetId: company._id,
          title: company.name,
          meta: company.industry,
        }),
      });
      const data = await res.json();
      if (data.success) {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800 backdrop-blur-xl shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
            <Building2 className="w-4 h-4" />
            <span>Corporate Partner Directory</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">Campus Recruiting Partners</h1>
          <p className="text-xs text-slate-400 mt-0.5">Explore corporate partner profiles, tech stacks, average package offerings, and past placement drives</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search company by name or industry..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-slate-900/90 border border-slate-800 focus:border-amber-500 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none transition"
        />
      </div>

      {/* Companies Grid */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
          <span className="text-xs font-semibold">Loading Corporate Directory...</span>
        </div>
      ) : companies.length === 0 ? (
        <div className="p-12 text-center text-slate-500 text-xs bg-slate-900/50 rounded-2xl border border-slate-800">
          No corporate partner profiles found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {companies.map((company) => (
            <div
              key={company._id}
              className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 transition-all shadow-xl backdrop-blur-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center font-bold text-amber-400 text-lg shrink-0">
                      {company.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white leading-snug">{company.name}</h3>
                      <div className="text-[11px] text-amber-400 font-semibold">{company.industry}</div>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleBookmark(company)}
                    title="Bookmark Company"
                    className="p-2 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-800 transition"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-2 text-xs text-slate-300 my-4">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Average Package: <strong className="text-white">{company.package || '10 LPA'}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>Location: {company.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    <a href={company.website || '#'} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline truncate">
                      {company.website || 'https://company.com'}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end">
                <button
                  onClick={() => {
                    setSelectedCompany(company);
                    setIsViewModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition"
                >
                  <Eye className="w-3.5 h-3.5 text-amber-400" />
                  <span>View Details</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL: VIEW COMPANY DETAILS */}
      {isViewModalOpen && selectedCompany && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center font-bold text-amber-400 text-base">
                  {selectedCompany.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{selectedCompany.name}</h3>
                  <p className="text-xs text-amber-400 font-semibold">{selectedCompany.industry}</p>
                </div>
              </div>
              <button onClick={() => setIsViewModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                <div><span className="text-slate-500">Website:</span> <a href={selectedCompany.website} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">{selectedCompany.website}</a></div>
                <div><span className="text-slate-500">Location:</span> <span className="text-slate-300">{selectedCompany.location}</span></div>
                <div><span className="text-slate-500">Package Range:</span> <span className="text-emerald-400 font-bold">{selectedCompany.package}</span></div>
              </div>

              {selectedCompany.description && (
                <div>
                  <span className="text-slate-400 font-bold block mb-1">Company Overview:</span>
                  <p className="text-slate-300 leading-relaxed">{selectedCompany.description}</p>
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