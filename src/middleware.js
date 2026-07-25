// src/middleware.js
import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Ikkada manam user login ayyada leda, role enti anedi Cookies nundi techukuntam
  // (For example, assume we have a cookie named 'userRole' which is either 'admin' or 'student')
  const userRole = request.cookies.get('userRole')?.value; 
  
  // 1. User login avvakunda Admin or Student portal access chestunte -> Login page ki pampu
  if (!userRole && (pathname.startsWith('/admin') || pathname.startsWith('/student'))) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // 2. Student velli Admin page access cheyadaniki try cheste -> Student Dashboard ki pampu
  if (userRole === 'student' && pathname.startsWith('/admin')) {
    return NextResponse.redirect(new URL('/student/dashboard', request.url));
  }

  // 3. Admin velli Student page access cheyadaniki try cheste -> Admin Dashboard ki pampu
  if (userRole === 'admin' && pathname.startsWith('/student')) {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  }

  // Anni correct ga unte, page ni open avvanivvu
  return NextResponse.next();
}

// Ee routes ki matrame middleware run avvali ani cheppadaniki config
export const config = {
  matcher: ['/admin/:path*', '/student/:path*'],
};