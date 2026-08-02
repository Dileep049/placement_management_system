import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import Material from '@/models/Material';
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

    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category') || '';
    const search = searchParams.get('search') || '';

    const query = {};
    if (category) query.category = category;
    if (search) query.title = { $regex: search, $options: 'i' };

    const [materials, userBookmarks] = await Promise.all([
      Material.find(query).sort({ createdAt: -1 }),
      Bookmark.find({ studentId: payload.id, targetType: 'material' }),
    ]);

    const bookmarkedIds = new Set(userBookmarks.map((b) => b.targetId));

    const enrichedMaterials = materials.map((m) => ({
      ...m.toObject(),
      isBookmarked: bookmarkedIds.has(m._id.toString()),
    }));

    return NextResponse.json({ success: true, materials: enrichedMaterials });
  } catch (error) {
    console.error('GET /api/student/study-materials error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch study materials' }, { status: 500 });
  }
}
