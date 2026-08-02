import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import Company from '@/models/Company';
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
    const search = searchParams.get('search') || '';

    const query = search ? { name: { $regex: search, $options: 'i' } } : {};
    const companies = await Company.find(query).sort({ createdAt: -1 });

    return NextResponse.json({ success: true, companies });
  } catch (error) {
    console.error('GET /api/admin/companies error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch companies' }, { status: 500 });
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

    const { name, logo, website, location, industry, package: pkg, hrName, hrEmail, phone, description } = body;

    if (!name) {
      return NextResponse.json({ success: false, message: 'Company Name is required' }, { status: 400 });
    }

    const newCompany = await Company.create({
      name: name.trim(),
      logo: logo || '',
      website: website || '',
      location: location || 'Global',
      industry: industry || 'Information Technology',
      package: pkg || '12 LPA',
      hrName: hrName || 'HR Team',
      hrEmail: hrEmail || '',
      phone: phone || '',
      description: description || '',
    });

    return NextResponse.json({ success: true, message: 'Company added successfully', company: newCompany }, { status: 201 });
  } catch (error) {
    console.error('POST /api/admin/companies error:', error);
    return NextResponse.json({ success: false, message: 'Failed to add company' }, { status: 500 });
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

    if (!id) return NextResponse.json({ success: false, message: 'Company ID required' }, { status: 400 });

    const updated = await Company.findByIdAndUpdate(id, updateData, { new: true });
    return NextResponse.json({ success: true, message: 'Company updated successfully', company: updated });
  } catch (error) {
    console.error('PUT /api/admin/companies error:', error);
    return NextResponse.json({ success: false, message: 'Failed to update company' }, { status: 500 });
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

    if (!id) return NextResponse.json({ success: false, message: 'Company ID required' }, { status: 400 });

    await Company.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: 'Company deleted successfully' });
  } catch (error) {
    console.error('DELETE /api/admin/companies error:', error);
    return NextResponse.json({ success: false, message: 'Failed to delete company' }, { status: 500 });
  }
}
