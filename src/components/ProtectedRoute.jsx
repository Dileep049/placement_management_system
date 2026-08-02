'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function ProtectedRoute({ children, allowedRole }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function checkAuth() {
      try {
        const res = await fetch('/api/auth/me');
        const contentType = res.headers.get('content-type');
        let data = null;

        if (res.ok && contentType && contentType.includes('application/json')) {
          data = await res.json();
        }

        if (!isMounted) return;

        if (data && data.success && data.user) {
          if (allowedRole && data.user.role !== allowedRole) {
            // Role mismatch -> redirect to appropriate dashboard or /login
            if (data.user.role === 'admin') {
              router.replace('/admin/dashboard');
            } else if (data.user.role === 'student') {
              router.replace('/student/dashboard');
            } else {
              router.replace('/login');
            }
          } else {
            setAuthorized(true);
            setLoading(false);
          }
        } else {
          const loginTarget = allowedRole === 'admin' ? '/admin/login' : allowedRole === 'student' ? '/student/login' : '/login';
          router.replace(loginTarget);
        }
      } catch (err) {
        console.error('Auth verification error:', err);
        if (isMounted) {
          const loginTarget = allowedRole === 'admin' ? '/admin/login' : allowedRole === 'student' ? '/student/login' : '/login';
          router.replace(loginTarget);
        }
      }
    }

    checkAuth();

    return () => {
      isMounted = false;
    };
  }, [allowedRole, router]);

  if (loading || !authorized) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 font-sans">
        <div className="flex flex-col items-center gap-4 bg-slate-900/90 border border-slate-800 p-8 rounded-3xl shadow-2xl backdrop-blur-xl max-w-sm text-center">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Loader2 className="w-6 h-6 animate-spin" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Authenticating Session</h3>
            <p className="text-xs text-slate-400 mt-1">Verifying access permissions...</p>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
