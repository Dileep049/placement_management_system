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
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden. Admin access required.' }, { status: 403 });
    }

    await dbConnect();

    const students = await Student.find({}).select('-password').sort({ createdAt: -1 });

    return NextResponse.json({ success: true, students }, { status: 200 });
  } catch (error) {
    console.error('GET /api/admin/students error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch students list' }, { status: 500 });
  }
}
