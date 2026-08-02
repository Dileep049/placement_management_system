'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    async function checkAuth() {
      try {
        const meRes = await fetch('/api/auth/me');
        const contentType = meRes.headers.get('content-type');
        if (meRes.ok && contentType && contentType.includes('application/json')) {
          const meData = await meRes.json();
          if (meData.success && meData.user) {
            setUser(meData.user);
          }
        }
      } catch (err) {
        console.error('Navbar status check error:', err);
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (e) {
      console.error(e);
    }
    document.cookie = 'userRole=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    setUser(null);
    router.replace('/');
  };

  return (
    <nav className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-white">
            <span className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-sm">🎓</span>
            PlacementPortal
          </Link>

          {/* Navigation Items */}
          <div className="flex items-center gap-4 text-sm font-medium">
            {!loading && (
              <>
                {user ? (
                  // AFTER LOGIN
                  <>
                    <Link
                      href={user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'}
                      className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white transition"
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="px-4 py-2 rounded-xl bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white transition border border-red-500/30"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  // BEFORE LOGIN
                  <>
                    <Link
                      href="/admin/login"
                      className="text-slate-300 hover:text-white px-3 py-2 transition"
                    >
                      Admin Login
                    </Link>
                    <Link
                      href="/student/login"
                      className="text-slate-300 hover:text-white px-3 py-2 transition"
                    >
                      Student Login
                    </Link>
                    <Link
                      href="/admin/register"
                      className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white shadow-md transition"
                    >
                      Admin Register
                    </Link>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}