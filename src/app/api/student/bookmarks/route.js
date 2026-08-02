import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import Bookmark from '@/models/Bookmark';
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

    const bookmarks = await Bookmark.find({ studentId: payload.id }).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, bookmarks });
  } catch (error) {
    console.error('GET /api/student/bookmarks error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch bookmarks' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'student') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();
    const { targetType, targetId, title, meta } = await req.json();

    if (!targetType || !targetId || !title) {
      return NextResponse.json({ success: false, message: 'TargetType, TargetId and Title are required' }, { status: 400 });
    }

    const existing = await Bookmark.findOne({ studentId: payload.id, targetType, targetId });
    if (existing) {
      await Bookmark.findByIdAndDelete(existing._id);
      return NextResponse.json({ success: true, message: 'Bookmark removed', isBookmarked: false });
    }

    const bookmark = await Bookmark.create({
      studentId: payload.id,
      targetType,
      targetId,
      title,
      meta: meta || '',
    });

    return NextResponse.json({ success: true, message: 'Bookmark added', isBookmarked: true, bookmark });
  } catch (error) {
    console.error('POST /api/student/bookmarks error:', error);
    return NextResponse.json({ success: false, message: 'Failed to toggle bookmark' }, { status: 500 });
  }
}
