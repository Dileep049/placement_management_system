'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  User,
  Briefcase,
  Building2,
  BookOpen,
  CheckSquare,
  FileText,
  Bell,
  LogOut,
  GraduationCap,
  Menu,
  X,
} from 'lucide-react';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function StudentLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [studentUser, setStudentUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // If viewing login page, do not render student sidebar layout
  const isAuthPage = pathname === '/student/login';

  useEffect(() => {
    if (!isAuthPage) {
      fetch('/api/auth/me')
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.user) {
            setStudentUser(data.user);
          }
        })
        .catch((err) => console.error(err));
    }
  }, [isAuthPage]);

  if (isAuthPage) {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/student/login');
    } catch (err) {
      console.error(err);
    }
  };

  const navItems = [
    { name: 'Dashboard', href: '/student/dashboard', icon: LayoutDashboard },
    { name: 'Profile', href: '/student/profile', icon: User },
    { name: 'Placement Drives', href: '/student/drives', icon: Briefcase },
    { name: 'Companies', href: '/student/companies', icon: Building2 },
    { name: 'Study Materials', href: '/student/study-materials', icon: BookOpen },
    { name: 'Coding Challenges', href: '/student/coding', icon: CheckSquare },
    { name: 'Resume', href: '/student/resume', icon: FileText },
    { name: 'Notifications', href: '/student/notifications', icon: Bell },
    { name: 'Bookmarks', href: '/student/bookmarks', icon: BookOpen },
    { name: 'Settings', href: '/student/settings', icon: User },
  ];

  return (
    <ProtectedRoute allowedRole="student">
      <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans">
        {/* Sidebar Overlay for Mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar Container */}
        <aside
          className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-900/90 backdrop-blur-xl border-r border-slate-800/80 flex flex-col justify-between transition-transform duration-300 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <div>
            {/* Logo / Brand Header */}
            <div className="h-16 px-6 flex items-center justify-between border-b border-slate-800/80">
              <Link href="/student/dashboard" className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-white leading-none">Placement Portal</div>
                  <div className="text-[10px] text-blue-400 font-semibold tracking-wider uppercase mt-1">Student Workspace</div>
                </div>
              </Link>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Nav Items */}
            <nav className="p-4 space-y-1.5 overflow-y-auto max-h-[calc(100vh-140px)]">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || (item.href !== '/student/dashboard' && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-blue-600/20 border border-blue-500/30 text-blue-300 shadow-sm'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* User Profile & Logout */}
          <div className="p-4 border-t border-slate-800/80 bg-slate-900/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-300 font-bold text-xs shrink-0">
                  {studentUser?.name ? studentUser.name.charAt(0).toUpperCase() : 'S'}
                </div>
                <div className="truncate">
                  <div className="text-xs font-semibold text-white truncate">{studentUser?.name || 'Student User'}</div>
                  <div className="text-[10px] text-slate-400 truncate">{studentUser?.email || 'student@portal.com'}</div>
                </div>
              </div>
              <button
                onClick={handleLogout}
                title="Logout"
                className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors shrink-0"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Navbar */}
          <header className="h-16 bg-slate-900/60 backdrop-blur-xl border-b border-slate-800/80 px-6 flex items-center justify-between sticky top-0 z-30">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-slate-400 hover:text-white"
              >
                <Menu className="w-6 h-6" />
              </button>
              <h2 className="text-sm font-bold text-white capitalize hidden sm:block">
                {pathname.split('/')[2]?.replace('-', ' ') || 'Dashboard'}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-950/80 border border-slate-800 rounded-full text-xs text-blue-400 font-semibold">
                <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
                <span>Student Role</span>
              </div>
            </div>
          </header>

          {/* Page View Body */}
          <main className="flex-1 p-6 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}