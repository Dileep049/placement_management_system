'use client';

import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const { role, logout } = useContext(AuthContext);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const pathname = usePathname();

  // Updated Admin Links with new modules
  const adminLinks = [
    { name: 'Dashboard', href: '/admin/dashboard' },
    { name: 'Drives', href: '/admin/drives' },
    { name: 'Students', href: '/admin/students' },
    { name: 'Companies', href: '/admin/companies' },
    { name: 'Tests', href: '/admin/tests' },
    { name: 'Materials', href: '/admin/materials' },
    { name: 'Reports', href: '/admin/reports' },
  ];

  // Updated Student Links
  const studentLinks = [
    { name: 'Dashboard', href: '/student/dashboard' },
    { name: 'Drives', href: '/student/drives' },
    { name: 'Tests', href: '/student/tests' },
    { name: 'Materials', href: '/student/materials' },
    { name: 'Profile', href: '/student/profile' },
  ];

  const links = role === 'admin' ? adminLinks : role === 'student' ? studentLinks : [];

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Left side - Logo & Navigation Links */}
          <div className="flex items-center gap-6">
            <Link href="/" className="text-xl font-bold text-blue-600 tracking-tight mr-4">
              PlacementPortal
            </Link>

            {/* Desktop Navigation Links - Added overflow-x-auto so they fit well */}
            {role && (
              <div className="hidden lg:flex space-x-1">
                {links.map((link) => {
                  const isActive = pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive 
                          ? 'bg-blue-50 text-blue-700' 
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right side - Profile & Logout */}
          <div className="flex items-center gap-4">
            {role ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors focus:outline-none"
                >
                  <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold uppercase">
                    {role[0]}
                  </div>
                  <span className="hidden sm:block capitalize">{role}</span>
                </button>

                {/* Dropdown Menu */}
                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-100 py-1">
                    {role === 'student' && (
                      <Link 
                        href="/student/profile" 
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 lg:hidden"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        My Profile
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        setIsProfileOpen(false);
                        logout();
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex gap-4">
                <Link href="/login" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">
                  Log In
                </Link>
                <Link href="/register" className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}