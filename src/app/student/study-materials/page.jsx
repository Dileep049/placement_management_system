'use client';

import { useState, useEffect } from 'react';
import {
  BookOpen,
  Search,
  Download,
  Bookmark,
  CheckCircle2,
  Loader2,
  ExternalLink,
  Video,
} from 'lucide-react';

export default function StudentStudyMaterialsPage() {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [completedIds, setCompletedIds] = useState(new Set());

  const categories = ['Java', 'Python', 'SQL', 'React', 'Aptitude', 'Reasoning', 'HR', 'System Design'];

  const fetchMaterials = async () => {
    try {
      const query = new URLSearchParams({
        category: categoryFilter,
        search: searchTerm,
      });
      const res = await fetch(`/api/student/study-materials?${query}`);
      const data = await res.json();
      if (data.success) setMaterials(data.materials || []);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMaterials();
  }, [categoryFilter, searchTerm]);

  const toggleCompleted = (id) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleBookmark = async (material) => {
    try {
      const res = await fetch('/api/student/bookmarks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetType: 'material',
          targetId: material._id,
          title: material.title,
          meta: material.category,
        }),
      });
      const data = await res.json();
      if (data.success) {
        alert(data.message);
        fetchMaterials();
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
          <div className="flex items-center gap-2 text-xs font-bold text-purple-400 uppercase tracking-wider mb-1">
            <BookOpen className="w-4 h-4" />
            <span>Interview Prep & Learning Repository</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">Study Materials & Notes</h1>
          <p className="text-xs text-slate-400 mt-0.5">Access TPO-uploaded question banks, cheatsheets, aptitude materials, and video lectures</p>
        </div>

        {/* Progress Badge */}
        <div className="flex items-center gap-2 text-xs font-semibold text-purple-300 bg-purple-500/10 px-3.5 py-2 rounded-xl border border-purple-500/20">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Completed: {completedIds.size} / {materials.length}</span>
        </div>
      </div>

      {/* Category Pills & Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <button
            onClick={() => setCategoryFilter('')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap ${
              categoryFilter === '' ? 'bg-purple-600 text-white shadow-md' : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            All Materials
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition whitespace-nowrap ${
                categoryFilter === cat ? 'bg-purple-600 text-white shadow-md' : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search material title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900/90 border border-slate-800 focus:border-purple-500 rounded-xl py-2 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none transition"
          />
        </div>
      </div>

      {/* Materials Grid */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
          <span className="text-xs font-semibold">Loading Preparation Materials...</span>
        </div>
      ) : materials.length === 0 ? (
        <div className="p-12 text-center text-slate-500 text-xs bg-slate-900/50 rounded-2xl border border-slate-800">
          No preparation materials available in this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {materials.map((mat) => {
            const isCompleted = completedIds.has(mat._id);
            return (
              <div
                key={mat._id}
                className={`p-5 rounded-2xl bg-slate-900/80 border transition-all shadow-xl backdrop-blur-xl flex flex-col justify-between ${
                  isCompleted ? 'border-emerald-500/40 bg-emerald-950/10' : 'border-slate-800 hover:border-purple-500/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider bg-purple-500/10 px-2.5 py-0.5 rounded-full border border-purple-500/20">
                      {mat.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => toggleCompleted(mat._id)}
                        title={isCompleted ? 'Mark Incomplete' : 'Mark Completed'}
                        className={`p-1.5 rounded-lg transition ${
                          isCompleted ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-500 hover:text-white'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => toggleBookmark(mat)}
                        title="Bookmark Material"
                        className={`p-1.5 rounded-lg transition ${
                          mat.isBookmarked ? 'text-amber-400 bg-amber-500/10' : 'text-slate-500 hover:text-white'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 leading-snug">{mat.title}</h3>
                  {mat.description && <p className="text-xs text-slate-400 line-clamp-2 mb-4 leading-relaxed">{mat.description}</p>}
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <a
                    href={mat.fileUrl || mat.videoUrl || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600/20 text-purple-300 hover:bg-purple-600 hover:text-white text-xs font-semibold transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download / View Resource</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
