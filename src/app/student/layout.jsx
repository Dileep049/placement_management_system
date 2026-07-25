'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function StudentLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  // Exclude sidebar on student login page
  if (pathname === '/student/login') {
    return <>{children}</>;
  }

  // Exact 9 required sidebar items
  const studentLinks = [
    { name: 'Dashboard', path: '/student/dashboard', icon: '🏠' },
    { name: 'Profile', path: '/student/profile', icon: '👤' },
    { name: 'Companies', path: '/student/companies', icon: '🏢' },
    { name: 'Placement Drives', path: '/student/placement-drives', icon: '🚀' },
    { name: 'Study Materials', path: '/student/study-materials', icon: '📚' },
    { name: 'Assessments', path: '/student/assessments', icon: '📝' },
    { name: 'Resume', path: '/student/resume', icon: '📄' },
    { name: 'Notifications', path: '/student/notifications', icon: '🔔' },
  ];

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (e) {
      console.error(e);
    }
    // Delete cookies
    document.cookie = 'userRole=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    router.replace('/student/login');
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center font-bold text-white mr-3">
            S
          </div>
          <span className="text-lg font-bold text-white tracking-tight">Student Portal</span>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {studentLinks.map((link) => {
            const isActive = pathname === link.path || (link.path !== '/student/dashboard' && pathname.startsWith(link.path));
            return (
              <Link
                key={link.name}
                href={link.path}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-emerald-600/15 text-emerald-400 border border-emerald-500/30'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="text-base">{link.icon}</span>
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3.5 py-2.5 text-sm font-medium text-red-400 hover:bg-red-500/10 rounded-xl transition-all border border-transparent hover:border-red-500/20"
          >
            <span>🚪</span> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <div className="p-8 max-w-7xl w-full mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}