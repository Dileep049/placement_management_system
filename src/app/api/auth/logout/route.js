import { NextResponse } from 'next/server';

export async function POST() {
  const response = NextResponse.json(
    { success: true, message: 'Logged out successfully' },
    { status: 200 }
  );

  // Expire auth cookies immediately
  response.cookies.set('token', '', {
    httpOnly: true,
    expires: new Date(0),
    path: '/',
  });

  response.cookies.set('userRole', '', {
    httpOnly: false,
    expires: new Date(0),
    path: '/',
  });

  return response;
}
