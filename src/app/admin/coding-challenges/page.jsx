'use client';

const mockChallenges = [
  { id: 1, title: 'Two Sum & HashMap Optimization', difficulty: 'Easy', category: 'Arrays & Hashing', solvedBy: 142 },
  { id: 2, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', category: 'Sliding Window', solvedBy: 98 },
  { id: 3, title: 'Serialize and Deserialize Binary Tree', difficulty: 'Hard', category: 'Trees & Graphs', solvedBy: 34 },
  { id: 4, title: 'LRU Cache Implementation', difficulty: 'Medium', category: 'Data Structures', solvedBy: 76 },
];

export default function AdminCodingChallengesPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Coding Challenges</h1>
          <p className="text-slate-400 text-sm mt-0.5">Publish algorithmic problem sets and technical assessments</p>
        </div>
        <button className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/30 transition">
          + Add Problem
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockChallenges.map((c) => (
          <div key={c.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-base">{c.title}</h3>
              <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                c.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                c.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                'bg-red-500/10 text-red-400 border border-red-500/20'
              }`}>
                {c.difficulty}
              </span>
            </div>
            <p className="text-xs text-slate-400">Category: <span className="text-slate-300">{c.category}</span></p>
            <div className="pt-2 flex items-center justify-between text-xs text-slate-500 border-t border-slate-800">
              <span>Solved by {c.solvedBy} students</span>
              <button className="text-blue-400 hover:underline">Edit Problem</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
