import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import Student from '@/models/Student';
import bcrypt from 'bcryptjs';
import { verifyToken } from '@/utils/jwt';

export async function PUT(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'student') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();
    const { currentPassword, newPassword } = await req.json();

    const student = await Student.findById(payload.id);
    if (!student) return NextResponse.json({ success: false, message: 'Student not found' }, { status: 404 });

    if (newPassword && newPassword.trim()) {
      if (currentPassword) {
        const isValid = await bcrypt.compare(currentPassword, student.password);
        if (!isValid) {
          return NextResponse.json({ success: false, message: 'Current password is incorrect' }, { status: 400 });
        }
      }
      student.password = await bcrypt.hash(newPassword, 10);
      await student.save();
    }

    return NextResponse.json({ success: true, message: 'Settings updated successfully' });
  } catch (error) {
    console.error('PUT /api/student/settings error:', error);
    return NextResponse.json({ success: false, message: 'Failed to update settings' }, { status: 500 });
  }
}
