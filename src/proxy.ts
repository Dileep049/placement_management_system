import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = process.env.JWT_SECRET || 'placement_portal_super_secret_jwt_key_2026';
const secretKey = new TextEncoder().encode(JWT_SECRET);

async function getRoleFromToken(req: NextRequest): Promise<string | null> {
  const token = req.cookies.get('token')?.value;
  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, secretKey);
    return (payload.role as string) || null;
  } catch (err) {
    return null;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Ignore Next.js static assets and API routes
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  const role = await getRoleFromToken(request);

  const isAdminProtected = pathname.startsWith('/admin') && pathname !== '/admin/login' && pathname !== '/admin/register';
  const isStudentProtected = pathname.startsWith('/student') && pathname !== '/student/login';

  // 6. Dashboard Protection: Without login, /admin/dashboard and /student/dashboard must never open
  if (!role) {
    if (isAdminProtected) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
    if (isStudentProtected) {
      return NextResponse.redirect(new URL('/student/login', request.url));
    }
    return NextResponse.next();
  }

  // 5. Role Protection
  // If role == admin, allow only /admin/*
  // Admin must never access student pages.
  if (role === 'admin') {
    if (pathname.startsWith('/student')) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
    if (pathname === '/admin/login' || pathname === '/admin/register' || pathname === '/login' || pathname === '/register') {
      return NextResponse.redirect(new URL('/admin/dashboard', request.url));
    }
  }

  // If role == student, allow only /student/*
  // Student must never access admin pages.
  if (role === 'student') {
    if (pathname.startsWith('/admin')) {
      return NextResponse.redirect(new URL('/student/login', request.url));
    }
    if (pathname === '/student/login' || pathname === '/login' || pathname === '/register') {
      return NextResponse.redirect(new URL('/student/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const middleware = proxy;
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
