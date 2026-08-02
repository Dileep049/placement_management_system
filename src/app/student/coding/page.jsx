'use client';

import { useState, useEffect } from 'react';
import {
  Code,
  Search,
  X,
  Loader2,
  Play,
  CheckCircle2,
  XCircle,
  Trophy,
  History,
  Terminal,
  FileCode,
} from 'lucide-react';

export default function StudentCodingPage() {
  const [problems, setProblems] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('problems'); // 'problems', 'history', 'leaderboard'

  // Code Workspace Modal
  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState(false);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('Java');
  const [submitLoading, setSubmitLoading] = useState(false);
  const [result, setResult] = useState(null);

  const fetchData = async () => {
    try {
      const res = await fetch('/api/student/coding');
      const data = await res.json();
      if (data.success) {
        setProblems(data.problems || []);
        setSubmissions(data.mySubmissions || []);
        setLeaderboard(data.leaderboard || []);
      }
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openWorkspace = (problem) => {
    setSelectedProblem(problem);
    setCode(problem.starterCode || `// Write your ${language} solution here\npublic class Solution {\n    public static void main(String[] args) {\n        // Enter code\n    }\n}`);
    setResult(null);
    setIsWorkspaceOpen(true);
  };

  const handleSubmitSolution = async (e) => {
    e.preventDefault();
    if (!selectedProblem?._id || !code.trim()) return;

    setSubmitLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/student/coding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problemId: selectedProblem._id,
          code,
          language,
        }),
      });

      const data = await res.json();
      setSubmitLoading(false);

      if (data.success) {
        setResult(data.submission);
        fetchData();
      } else {
        alert(data.message || 'Submission failed');
      }
    } catch (err) {
      console.error(err);
      setSubmitLoading(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800 backdrop-blur-xl shadow-xl">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">
            <Code className="w-4 h-4" />
            <span>Technical Assessment Workspace</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">Algorithmic Coding Challenges</h1>
          <p className="text-xs text-slate-400 mt-0.5">Solve TPO coding assessment problems, write code solutions, pass automated test cases, and climb the campus leaderboard</p>
        </div>

        <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('problems')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'problems' ? 'bg-cyan-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Problems ({problems.length})
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'history' ? 'bg-cyan-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            My Submissions ({submissions.length})
          </button>
          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'leaderboard' ? 'bg-cyan-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Leaderboard
          </button>
        </div>
      </div>

      {loading ? (
        <div className="p-12 text-center text-slate-400 flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-cyan-500" />
          <span className="text-xs font-semibold">Loading Coding Environment...</span>
        </div>
      ) : activeTab === 'problems' ? (
        /* TAB 1: PROBLEMS GRID */
        problems.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-xs bg-slate-900/50 rounded-2xl border border-slate-800">
            No coding challenges currently published by Admin.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {problems.map((prob) => (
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
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 leading-snug">{prob.title}</h3>
                  <p className="text-xs text-slate-400 line-clamp-2 mb-4 leading-relaxed">{prob.description}</p>
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-end">
                  <button
                    onClick={() => openWorkspace(prob)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-lg shadow-cyan-600/20 transition"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Solve Challenge</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      ) : activeTab === 'history' ? (
        /* TAB 2: SUBMISSIONS HISTORY */
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl backdrop-blur-xl p-6">
          <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
            <History className="w-4 h-4 text-cyan-400" />
            <span>My Submission Log</span>
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950/80 border-b border-slate-800 uppercase text-[10px] text-slate-400 font-bold tracking-wider">
                <tr>
                  <th className="py-3.5 px-4">Problem</th>
                  <th className="py-3.5 px-4">Language</th>
                  <th className="py-3.5 px-4">Verdict Status</th>
                  <th className="py-3.5 px-4">Score</th>
                  <th className="py-3.5 px-4">Execution Time</th>
                  <th className="py-3.5 px-4">Submitted At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {submissions.map((sub) => (
                  <tr key={sub._id} className="hover:bg-slate-800/40 transition">
                    <td className="py-3.5 px-4 font-bold text-white">{sub.problemTitle}</td>
                    <td className="py-3.5 px-4 font-mono text-cyan-400">{sub.language}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                          sub.status === 'Accepted'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                        }`}
                      >
                        {sub.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-purple-400">{sub.score} pts</td>
                    <td className="py-3.5 px-4 text-slate-400 font-mono">{sub.executionTime || '15ms'}</td>
                    <td className="py-3.5 px-4 text-slate-400">{new Date(sub.submittedAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* TAB 3: LEADERBOARD */
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl backdrop-blur-xl p-6 max-w-2xl mx-auto">
          <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Campus Coding Leaderboard</span>
          </h3>

          <div className="space-y-2">
            {leaderboard.map((lb, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                      idx === 0
                        ? 'bg-amber-500 text-slate-950'
                        : idx === 1
                        ? 'bg-slate-300 text-slate-950'
                        : idx === 2
                        ? 'bg-amber-700 text-white'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    #{idx + 1}
                  </div>
                  <div>
                    <div className="font-bold text-white">{lb.studentName}</div>
                    <div className="text-[10px] text-slate-400">Solved: {lb.solvedCount} Problems</div>
                  </div>
                </div>
                <div className="font-bold text-cyan-400 text-sm">{lb.totalScore} pts</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CODE WORKSPACE MODAL */}
      {isWorkspaceOpen && selectedProblem && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-4xl w-full p-6 shadow-2xl space-y-4 max-h-[95vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">{selectedProblem.title}</h3>
                <span className="text-xs text-cyan-400 font-semibold">{selectedProblem.difficulty} Problem</span>
              </div>
              <button onClick={() => setIsWorkspaceOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Description & Constraints */}
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 space-y-2">
              <p className="leading-relaxed">{selectedProblem.description}</p>
              <div className="text-[11px] text-amber-400 font-mono">Constraints: {selectedProblem.constraints || '1 <= N <= 10^5'}</div>
            </div>

            {/* Language Selector */}
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-300">Language:</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg py-1 px-3 text-xs text-cyan-400 font-mono focus:outline-none"
              >
                <option value="Java">Java</option>
                <option value="Python">Python</option>
                <option value="C++">C++</option>
                <option value="JavaScript">JavaScript</option>
              </select>
            </div>

            {/* Code Textarea Workspace */}
            <div>
              <textarea
                rows={10}
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-emerald-400 focus:outline-none focus:border-cyan-500"
              />
            </div>

            {/* Evaluation Result Feedback */}
            {result && (
              <div
                className={`p-4 rounded-xl text-xs font-semibold flex items-center justify-between border ${
                  result.status === 'Accepted'
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                    : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                }`}
              >
                <div className="flex items-center gap-2">
                  {result.status === 'Accepted' ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                  <span>Verdict: {result.status} ({result.score} pts)</span>
                </div>
                <span className="font-mono text-[11px] text-slate-400">Exec Time: {result.executionTime}</span>
              </div>
            )}

            {/* Submit Bar */}
            <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
              <button onClick={() => setIsWorkspaceOpen(false)} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs">
                Cancel
              </button>
              <button
                onClick={handleSubmitSolution}
                disabled={submitLoading}
                className="px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-lg shadow-cyan-600/20 transition inline-flex items-center gap-2"
              >
                {submitLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                <Play className="w-4 h-4 fill-current" />
                <span>Submit Solution</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}