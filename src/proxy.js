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

  // Bypass static assets,Next internal files, and API endpoints
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  const role = await getRoleFromToken(request);

  const isAdminAuthPage = pathname === '/admin/login' || pathname === '/admin/register';
  const isStudentAuthPage = pathname === '/student/login';
  const isGenericLogin = pathname === '/login';

  const isAdminRoute = pathname.startsWith('/admin');
  const isStudentRoute = pathname.startsWith('/student');

  const isAdminProtected = isAdminRoute && !isAdminAuthPage;
  const isStudentProtected = isStudentRoute && !isStudentAuthPage;

  // 1. UNAUTHENTICATED USER ROUTE PROTECTION
  if (!role) {
    // Attempting to access protected /admin/* without login -> Redirect to /admin/login
    if (isAdminProtected) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
    // Attempting to access protected /student/* without login -> Redirect to /student/login
    if (isStudentProtected) {
      return NextResponse.redirect(new URL('/student/login', request.url));
    }
    // Accessing root / or /login -> Redirect to /login
    if (pathname === '/') {
      return NextResponse.redirect(new URL('/login', request.url));
    }
    return NextResponse.next();
  }

  // 2. AUTHENTICATED ADMIN ACCESS CONTROL
  if (role === 'admin') {
    // If Admin attempts to open any Student route or Login pages -> Redirect to /admin/dashboard
    if (isStudentRoute || isGenericLogin || isAdminAuthPage || isStudentAuthPage || pathname === '/') {
      return NextResponse.redirect(new URL('/admin/dashboard', request.url));
    }
    return NextResponse.next();
  }

  // 3. AUTHENTICATED STUDENT ACCESS CONTROL
  if (role === 'student') {
    // If Student attempts to open any Admin route or Login pages -> Redirect to /student/dashboard
    if (isAdminRoute || isGenericLogin || isAdminAuthPage || isStudentAuthPage || pathname === '/') {
      return NextResponse.redirect(new URL('/student/dashboard', request.url));
    }
    return NextResponse.next();
  }

  return NextResponse.next();
}

export default proxy;

export const config = {
  matcher: [
    '/',
    '/login',
    '/admin/:path*',
    '/student/:path*',
  ],
};
