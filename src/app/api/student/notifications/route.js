import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import Notification from '@/models/Notification';
import { verifyToken } from '@/utils/jwt';

export async function GET(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'student') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();

    const notifications = await Notification.find({ studentId: payload.id }).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, notifications });
  } catch (error) {
    console.error('GET /api/student/notifications error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch notifications' }, { status: 500 });
  }
}

export async function PATCH(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'student') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();

    await Notification.updateMany({ studentId: payload.id, isRead: false }, { isRead: true });
    return NextResponse.json({ success: true, message: 'All notifications marked as read' });
  } catch (error) {
    console.error('PATCH /api/student/notifications error:', error);
    return NextResponse.json({ success: false, message: 'Failed to update notifications' }, { status: 500 });
  }
}
