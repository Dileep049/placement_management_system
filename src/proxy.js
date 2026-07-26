import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = process.env.JWT_SECRET || 'placement_portal_super_secret_jwt_key_2026';
const secretKey = new TextEncoder().encode(JWT_SECRET);

async function getRoleFromToken(req) {
  const token = req.cookies.get('token')?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, secretKey);
    return payload.role || null;
  } catch (err) {
    return null;
  }
}

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  // Ignore static files, next internal files, and api routes
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  const role = await getRoleFromToken(request);

  // Direct redirection away from non-existent legacy registration paths
  if (pathname === '/register' || pathname === '/student/register') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  const isAdminAuthPage = pathname === '/admin/login' || pathname === '/admin/register';
  const isStudentAuthPage = pathname === '/student/login';
  const isAdminProtected = pathname.startsWith('/admin') && !isAdminAuthPage;
  const isStudentProtected = pathname.startsWith('/student') && !isStudentAuthPage;

  // 1. Unauthenticated Access Protection
  if (!role) {
    if (isAdminProtected || isStudentProtected) {
      return NextResponse.redirect(new URL('/', request.url));
    }
    return NextResponse.next();
  }

  // 2. Authenticated Admin Role Access Control
  if (role === 'admin') {
    // Admin must never access student pages or login/register pages
    if (pathname.startsWith('/student') || isAdminAuthPage || isStudentAuthPage || pathname === '/') {
      return NextResponse.redirect(new URL('/admin/dashboard', request.url));
    }
  }

  // 3. Authenticated Student Role Access Control
  if (role === 'student') {
    // Student must never access admin pages or login pages
    if (pathname.startsWith('/admin') || isAdminAuthPage || isStudentAuthPage || pathname === '/') {
      return NextResponse.redirect(new URL('/student/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export default proxy;

export const config = {
  matcher: [
    '/',
    '/login',
    '/register',
    '/admin/:path*',
    '/student/:path*',
  ],
};
