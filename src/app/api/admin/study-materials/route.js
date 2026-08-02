import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import Material from '@/models/Material';
import { verifyToken } from '@/utils/jwt';

export async function GET(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();

    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category') || '';
    const search = searchParams.get('search') || '';

    const query = {};
    if (category) query.category = category;
    if (search) query.title = { $regex: search, $options: 'i' };

    const materials = await Material.find(query).sort({ createdAt: -1 });

    return NextResponse.json({ success: true, materials });
  } catch (error) {
    console.error('GET /api/admin/study-materials error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch materials' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();
    const body = await req.json();

    const { title, type, category, fileUrl, videoUrl, description } = body;

    if (!title || !category) {
      return NextResponse.json({ success: false, message: 'Title and Category are required' }, { status: 400 });
    }

    const newMaterial = await Material.create({
      title: title.trim(),
      type: type || 'PDF',
      category: category || 'Java',
      fileUrl: fileUrl || '',
      videoUrl: videoUrl || '',
      description: description || '',
    });

    return NextResponse.json({ success: true, message: 'Study material uploaded successfully', material: newMaterial }, { status: 201 });
  } catch (error) {
    console.error('POST /api/admin/study-materials error:', error);
    return NextResponse.json({ success: false, message: 'Failed to upload material' }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();
    const body = await req.json();
    const { id, ...updateData } = body;

    if (!id) return NextResponse.json({ success: false, message: 'Material ID required' }, { status: 400 });

    const updated = await Material.findByIdAndUpdate(id, updateData, { new: true });
    return NextResponse.json({ success: true, message: 'Material updated successfully', material: updated });
  } catch (error) {
    console.error('PUT /api/admin/study-materials error:', error);
    return NextResponse.json({ success: false, message: 'Failed to update material' }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) return NextResponse.json({ success: false, message: 'Material ID required' }, { status: 400 });

    await Material.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: 'Material deleted successfully' });
  } catch (error) {
    console.error('DELETE /api/admin/study-materials error:', error);
    return NextResponse.json({ success: false, message: 'Failed to delete material' }, { status: 500 });
  }
}
