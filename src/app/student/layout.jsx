// src/app/student/layout.jsx
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function StudentLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  // Define all student routes here
  const studentLinks = [
    { name: 'Dashboard', path: '/student/dashboard', icon: '🏠' },
    { name: 'My Profile', path: '/student/profile', icon: '👤' },
    { name: 'Placement Drives', path: '/student/drives', icon: '🚀' },
    { name: 'Companies', path: '/student/companies', icon: '🏢' },
    { name: 'Study Materials', path: '/student/materials', icon: '📚' },
    { name: 'Assessments', path: '/student/tests', icon: '📝' },
    { name: 'Resume Manager', path: '/student/resume', icon: '📄' },
  ];

  // Logout Function
  const handleLogout = () => {
    // 1. Delete the cookie by setting its expiration date to the past
    document.cookie = "userRole=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    
    // 2. Redirect back to the login page
    router.push('/login');
  };

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col hidden md:flex shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <span className="text-xl font-bold text-blue-600">Student Portal</span>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {studentLinks.map((link) => {
            const isActive = pathname.startsWith(link.path);
            return (
              <Link
                key={link.name}
                href={link.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-blue-50 text-blue-700' 
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <span className="text-lg">{link.icon}</span>
                {link.name}
              </Link>
            );
          })}
        </nav>
        
        {/* User Info & Logout */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">
              S
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">Student User</p>
              <p className="text-xs text-gray-500 truncate">student@college.edu</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 w-full px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <span>🚪</span> Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
      
    </div>
  );
}