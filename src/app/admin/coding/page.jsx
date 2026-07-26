'use client';

import { useState } from 'react';
import { Code, Plus, CheckCircle, Clock } from 'lucide-react';

export default function AdminCodingPage() {
  const [challenges] = useState([
    { _id: '1', title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', tags: ['Trees', 'BFS'], submissions: 120 },
    { _id: '2', title: 'Two Sum & 3Sum Variant', difficulty: 'Easy', tags: ['Arrays', 'Hash Table'], submissions: 340 },
    { _id: '3', title: 'LRU Cache Design', difficulty: 'Hard', tags: ['Linked List', 'Hash Map'], submissions: 85 },
  ]);

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/70 backdrop-blur-xl p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Code className="w-6 h-6 text-indigo-400" />
            <span>Coding Challenges</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">Manage technical coding problems and test suites for students.</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-indigo-600/25 transition-all">
          <Plus className="w-4 h-4" />
          <span>Add Problem</span>
        </button>
      </div>

      <div className="space-y-4">
        {challenges.map((ch) => (
          <div key={ch._id} className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-5 shadow-xl flex items-center justify-between hover:border-slate-700 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-xs">
                <Code className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white mb-1">{ch.title}</h3>
                <div className="flex items-center gap-2 text-xs">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${ch.difficulty === 'Easy' ? 'bg-emerald-500/20 text-emerald-400' : ch.difficulty === 'Medium' ? 'bg-amber-500/20 text-amber-400' : 'bg-red-500/20 text-red-400'}`}>
                    {ch.difficulty}
                  </span>
                  <span className="text-slate-500">&bull; {ch.submissions} Submissions</span>
                </div>
              </div>
            </div>
            <button className="text-xs text-indigo-400 font-semibold hover:underline">Edit Test Cases &rarr;</button>
          </div>
        ))}
      </div>
    </div>
  );
}