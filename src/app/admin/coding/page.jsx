'use client';

import { useState, useEffect } from 'react';
import {
  Code,
  PlusCircle,
  Search,
  X,
  Loader2,
  Edit2,
  Trash2,
  Eye,
  CheckCircle,
  FileCode,
  Terminal,
} from 'lucide-react';

export default function AdminCodingChallengesPage() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedProblem, setSelectedProblem] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    difficulty: 'Medium',
    description: '',
    constraints: '1 <= N <= 10^5',
    inputFormat: 'First line contains integer N',
    outputFormat: 'Print the computed answer',
    sampleInput: '5\n1 2 3 4 5',
    sampleOutput: '15',
    hiddenTestCases: [{ input: '10\n1 2 3 4 5 6 7 8 9 10', output: '55' }],
    starterCode: '// Write Java solution\npublic class Solution {\n    public static void main(String[] args) {\n    }\n}',
    supportedLanguages: ['Java', 'Python', 'C++', 'JavaScript'],
  });

  const [formLoading, setFormLoading] = useState(false);

  const fetchProblems = async () => {
    try {
      const res = await fetch('/api/admin/coding');
      const data = await res.json();
      if (data.success) setProblems(data.problems || []);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProblems();
  }, []);

  const resetForm = () => {
    setFormData({
      title: '',
      difficulty: 'Medium',
      description: '',
      constraints: '1 <= N <= 10^5',
      inputFormat: 'First line contains integer N',
      outputFormat: 'Print the computed answer',
      sampleInput: '5\n1 2 3 4 5',
      sampleOutput: '15',
      hiddenTestCases: [{ input: '10\n1 2 3 4 5 6 7 8 9 10', output: '55' }],
      starterCode: '// Write Java solution\npublic class Solution {\n    public static void main(String[] args) {\n    }\n}',
      supportedLanguages: ['Java', 'Python', 'C++', 'JavaScript'],
    });
  };

  const handleAddProblem = async (e) => {
    e.preventDefault();
    setFormLoading(true);

    try {
      const res = await fetch('/api/admin/coding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.success) {
        setIsAddModalOpen(false);
        resetForm();
        fetchProblems();
      } else {
        alert(data.message || 'Failed to add problem');
      }
      setFormLoading(false);
    } catch (err) {
      console.error(err);
      setFormLoading(false);
    }
  };

  const handleDeleteProblem = async (id) => {
    if (!window.confirm('Are you sure you want to delete this coding problem?')) return;
    try {
      const res = await fetch(`/api/admin/coding?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) fetchProblems();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredProblems = problems.filter((p) =>
    (p.title || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 font-sans">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800 backdrop-blur-xl shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">
            <Code className="w-4 h-4" />
            <span>Technical Coding Challenges</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">Algorithmic Assessment Problems</h1>
          <p className="text-xs text-slate-400 mt-0.5">Manage coding challenge problem sets, hidden test cases, starter code templates, and constraints</p>
        </div>

        <button
          onClick={() => {
            resetForm();
            setIsAddModalOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-lg shadow-cyan-600/25 transition"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add Problem</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search problem title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-slate-900/90 border border-slate-800 focus:border-cyan-500 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none transition"
        />
      </div>

      {/* Problems Grid */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-cyan-500" />
          <span className="text-xs font-semibold">Loading Coding Problems...</span>
        </div>
      ) : filteredProblems.length === 0 ? (
        <div className="p-12 text-center text-slate-500 text-xs bg-slate-900/50 rounded-2xl border border-slate-800">
          No coding problems found. Click "Add Problem" to add a new coding challenge.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProblems.map((prob) => (
            <div
              key={prob._id}
              className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all shadow-xl backdrop-blur-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                      prob.difficulty === 'Easy'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : prob.difficulty === 'Hard'
                        ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    }`}
                  >
                    {prob.difficulty || 'Medium'}
                  </span>
                  <div className="flex gap-1 text-[10px] text-slate-400 font-mono">
                    {(prob.supportedLanguages || ['Java', 'Python']).map((lang) => (
                      <span key={lang} className="bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="text-base font-bold text-white mb-2 leading-snug">{prob.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2 mb-4 leading-relaxed">{prob.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => {
                    setSelectedProblem(prob);
                    setIsViewModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition"
                >
                  <Eye className="w-3.5 h-3.5 text-cyan-400" />
                  <span>View Details</span>
                </button>

                <button
                  onClick={() => handleDeleteProblem(prob._id)}
                  title="Delete Problem"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL: ADD PROBLEM */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-cyan-400" />
                <span>Add Coding Problem</span>
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddProblem} className="space-y-4 text-xs">
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-slate-300 mb-1">Problem Title</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Maximum Subarray Sum (Kadane's Algorithm)"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Difficulty</label>
                  <select
                    value={formData.difficulty}
                    onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Problem Description</label>
                <textarea
                  rows={3}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Given an integer array nums, find the subarray with the largest sum..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Input Format</label>
                  <input
                    type="text"
                    value={formData.inputFormat}
                    onChange={(e) => setFormData({ ...formData, inputFormat: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Output Format</label>
                  <input
                    type="text"
                    value={formData.outputFormat}
                    onChange={(e) => setFormData({ ...formData, outputFormat: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1">Sample Input</label>
                  <textarea
                    rows={2}
                    value={formData.sampleInput}
                    onChange={(e) => setFormData({ ...formData, sampleInput: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white font-mono focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1">Sample Output</label>
                  <textarea
                    rows={2}
                    value={formData.sampleOutput}
                    onChange={(e) => setFormData({ ...formData, sampleOutput: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white font-mono focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Constraints</label>
                <input
                  type="text"
                  value={formData.constraints}
                  onChange={(e) => setFormData({ ...formData, constraints: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 mb-1">Starter Code Template</label>
                <textarea
                  rows={3}
                  value={formData.starterCode}
                  onChange={(e) => setFormData({ ...formData, starterCode: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-emerald-400 font-mono focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300">
                  Cancel
                </button>
                <button type="submit" disabled={formLoading} className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold inline-flex items-center gap-2">
                  {formLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Save Problem</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: VIEW PROBLEM */}
      {isViewModalOpen && selectedProblem && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">{selectedProblem.title}</h3>
                <p className="text-xs text-cyan-400 font-semibold">{selectedProblem.difficulty} Problem</p>
              </div>
              <button onClick={() => setIsViewModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-300 max-h-[60vh] overflow-y-auto">
              <p className="leading-relaxed">{selectedProblem.description}</p>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div><span className="text-slate-500 font-bold">Constraints:</span> <span className="font-mono text-amber-400">{selectedProblem.constraints || 'None'}</span></div>
                <div><span className="text-slate-500 font-bold">Sample Input:</span> <pre className="text-emerald-400 font-mono text-[11px] mt-1">{selectedProblem.sampleInput}</pre></div>
                <div><span className="text-slate-500 font-bold">Sample Output:</span> <pre className="text-emerald-400 font-mono text-[11px] mt-1">{selectedProblem.sampleOutput}</pre></div>
              </div>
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