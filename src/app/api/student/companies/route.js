import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import Company from '@/models/Company';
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
    const search = searchParams.get('search') || '';

    const query = search ? { name: { $regex: search, $options: 'i' } } : {};
    const companies = await Company.find(query).sort({ name: 1 });

    return NextResponse.json({ success: true, companies });
  } catch (error) {
    console.error('GET /api/student/companies error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch companies' }, { status: 500 });
  }
}
