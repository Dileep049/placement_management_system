'use client';

import { useState, useEffect } from 'react';
import {
  Bookmark,
  Trash2,
  Loader2,
  Building2,
  BookOpen,
  Briefcase,
  Code,
} from 'lucide-react';

export default function StudentBookmarksPage() {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookmarks = async () => {
    try {
      const res = await fetch('/api/student/bookmarks');
      const data = await res.json();
      if (data.success) setBookmarks(data.bookmarks || []);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const handleRemoveBookmark = async (bookmark) => {
    try {
      const res = await fetch('/api/student/bookmarks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetType: bookmark.targetType,
          targetId: bookmark.targetId,
          title: bookmark.title,
        }),
      });
      const data = await res.json();
      if (data.success) fetchBookmarks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6 font-sans max-w-4xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800 backdrop-blur-xl shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
            <Bookmark className="w-4 h-4" />
            <span>Saved Resources & Drives</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">Bookmarked Items</h1>
          <p className="text-xs text-slate-400 mt-0.5">Quickly access bookmarked companies, study materials, placement drives, and coding problems</p>
        </div>
      </div>

      {/* Bookmarks List */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
          <span className="text-xs font-semibold">Loading Bookmarks...</span>
        </div>
      ) : bookmarks.length === 0 ? (
        <div className="p-12 text-center text-slate-500 text-xs bg-slate-900/50 rounded-2xl border border-slate-800">
          No bookmarked items saved yet. Click the bookmark icon on any company, drive, or study material to save it here.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bookmarks.map((b) => (
            <div
              key={b._id}
              className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-3 backdrop-blur-xl shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center font-bold text-amber-400">
                  {b.targetType === 'company' ? (
                    <Building2 className="w-5 h-5" />
                  ) : b.targetType === 'material' ? (
                    <BookOpen className="w-5 h-5 text-purple-400" />
                  ) : (
                    <Briefcase className="w-5 h-5 text-blue-400" />
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-white text-xs">{b.title}</h3>
                  <span className="text-[10px] uppercase font-bold text-amber-400">{b.targetType} &bull; {b.meta}</span>
                </div>
              </div>

              <button
                onClick={() => handleRemoveBookmark(b)}
                title="Remove Bookmark"
                className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
