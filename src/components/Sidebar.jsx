'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Sidebar() {
  const pathname = usePathname();
  const { role } = useContext(AuthContext);

  // Do not show the sidebar on public pages like login, register, or the homepage
  if (!role || pathname === '/login' || pathname === '/register' || pathname === '/forgot-password' || pathname === '/') {
    return null;
  }

  // Navigation routes based on role
  const adminLinks = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: '📊' },
    { name: 'Manage Drives', href: '/admin/drives', icon: '🏢' },
    { name: 'Students', href: '/admin/students', icon: '🎓' },
  ];

  const studentLinks = [
    { name: 'Dashboard', href: '/student/dashboard', icon: '📊' },
    { name: 'Upcoming Drives', href: '/student/drives', icon: '🏢' },
    { name: 'My Profile', href: '/student/profile', icon: '👤' },
  ];

  const links = role === 'admin' ? adminLinks : studentLinks;

  return (
    <aside className="w-64 bg-white border-r border-gray-200 hidden md:block flex-shrink-0 min-h-[calc(100vh-4rem)]">
      <div className="h-full px-3 py-6 overflow-y-auto">
        <div className="mb-4 px-4">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            {role} Menu
          </h2>
        </div>
        <ul className="space-y-2 font-medium">
          {links.map((link) => {
            const isActive = pathname.startsWith(link.href);
            return (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`flex items-center p-3 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-blue-50 text-blue-700 font-semibold' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <span className="mr-3 text-lg">{link.icon}</span>
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}