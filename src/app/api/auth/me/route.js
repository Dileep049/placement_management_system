import { NextResponse } from 'next/server';
import { verifyToken } from '@/utils/jwt';
import dbConnect from '@/utils/db';
import Admin from '@/models/Admin';
import Student from '@/models/Student';

export async function GET(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json({ success: false, message: 'Unauthenticated' }, { status: 401 });
    }

    const payload = await verifyToken(token);
    if (!payload || !payload.id) {
      return NextResponse.json({ success: false, message: 'Invalid or expired token' }, { status: 401 });
    }

    await dbConnect();

    let user = null;
    if (payload.role === 'admin') {
      user = await Admin.findById(payload.id).select('-password');
    } else if (payload.role === 'student') {
      user = await Student.findById(payload.id).select('-password');
    }

    if (!user) {
      return NextResponse.json({ success: false, message: 'User account not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, user }, { status: 200 });
  } catch (error) {
    console.error('API /api/auth/me error:', error);
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}
