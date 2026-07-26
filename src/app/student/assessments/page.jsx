'use client';

import { useState } from 'react';
import { CheckSquare, Clock, ArrowRight } from 'lucide-react';

export default function StudentAssessmentsPage() {
  const [assessments] = useState([
    { _id: '1', title: 'Data Structures & Algorithms Mock Test 1', duration: 60, questions: 30, marks: 100, status: 'Active' },
    { _id: '2', title: 'SQL & Database Design Assessment', duration: 45, questions: 25, marks: 50, status: 'Active' },
    { _id: '3', title: 'General Aptitude & Reasoning Evaluation', duration: 30, questions: 20, marks: 50, status: 'Active' },
  ]);

  return (
    <div className="space-y-6 font-sans">
      <div className="bg-slate-900/70 backdrop-blur-xl p-6 rounded-2xl border border-slate-800 shadow-xl">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <CheckSquare className="w-6 h-6 text-blue-400" />
          <span>Technical Mock Assessments</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">Take practice assessments to prepare for company technical rounds.</p>
      </div>

      <div className="space-y-4">
        {assessments.map((ass) => (
          <div key={ass._id} className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between hover:border-slate-700 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                <CheckSquare className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white mb-1">{ass.title}</h3>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-slate-500" /> {ass.duration} Mins</span>
                  <span>&bull; {ass.questions} Questions</span>
                  <span>&bull; {ass.marks} Marks</span>
                </div>
              </div>
            </div>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-blue-600/25 transition-all">
              <span>Start Assessment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
