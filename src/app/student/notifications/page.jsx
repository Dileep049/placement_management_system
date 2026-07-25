'use client';

const mockNotifications = [
  { id: 1, title: 'Google Drive Registration Extended', date: '2026-07-25', unread: true, message: 'Google has extended the registration deadline for CSE students until August 10th.' },
  { id: 2, title: 'Mock Coding Test Result Available', date: '2026-07-23', unread: false, message: 'Your score for the NQT Aptitude Test is now live. Check the Assessments tab.' },
  { id: 3, title: 'Resume Review Feedback Received', date: '2026-07-20', unread: false, message: 'The placement cell coordinator reviewed your resume draft.' },
];

export default function StudentNotificationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Notifications & Announcements</h1>
        <p className="text-slate-400 text-sm mt-0.5">Stay updated with placement cell alerts and drive schedules</p>
      </div>

      <div className="space-y-4">
        {mockNotifications.map((n) => (
          <div key={n.id} className={`p-6 rounded-2xl border transition ${
            n.unread ? 'bg-slate-900 border-emerald-500/40' : 'bg-slate-900/60 border-slate-800'
          }`}>
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                {n.unread && <span className="w-2 h-2 rounded-full bg-emerald-400"></span>}
                {n.title}
              </h3>
              <span className="text-xs text-slate-500">{n.date}</span>
            </div>
            <p className="text-sm text-slate-400 mt-2">{n.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}