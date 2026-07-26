import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import Student from '@/models/Student';
import { verifyToken } from '@/utils/jwt';

export async function GET(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'student') {
      return NextResponse.json({ success: false, message: 'Forbidden. Student access required.' }, { status: 403 });
    }

    await dbConnect();

    const student = await Student.findById(payload.id).select('-password');
    if (!student) {
      return NextResponse.json({ success: false, message: 'Student profile not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, student }, { status: 200 });
  } catch (error) {
    console.error('GET /api/student/profile error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch student profile' }, { status: 500 });
  }
}
