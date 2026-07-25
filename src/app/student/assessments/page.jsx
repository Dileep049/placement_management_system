'use client';

const studentTests = [
  { id: 1, title: 'National Qualification Test (NQT) Mock Assessment', duration: '90 Mins', questions: 60, status: 'Ready to Start' },
  { id: 2, title: 'Data Structures & Algorithms Technical Round', duration: '60 Mins', questions: 3, status: 'Ready to Start' },
  { id: 3, title: 'Quantitative Aptitude & Verbal Reasoning', duration: '45 Mins', questions: 40, status: 'Completed (Score: 88%)' },
];

export default function StudentAssessmentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Assessments & Mock Tests</h1>
        <p className="text-slate-400 text-sm mt-0.5">Practice online coding tests and campus aptitude exams</p>
      </div>

      <div className="space-y-4">
        {studentTests.map((t) => (
          <div key={t.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center justify-between flex-wrap gap-4">
            <div className="space-y-1">
              <h3 className="font-bold text-white text-lg">{t.title}</h3>
              <p className="text-xs text-slate-400">
                Duration: <span className="text-slate-200">{t.duration}</span> • Questions: {t.questions}
              </p>
            </div>
            {t.status.includes('Completed') ? (
              <span className="px-4 py-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl text-xs font-semibold">
                {t.status}
              </span>
            ) : (
              <button className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold shadow-lg transition">
                Start Test Now
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
