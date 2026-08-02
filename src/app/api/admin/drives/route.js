import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import PlacementDrive from '@/models/PlacementDrive';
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

    const drives = await PlacementDrive.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, drives });
  } catch (error) {
    console.error('GET /api/admin/drives error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch drives' }, { status: 500 });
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

    const { companyName, jobRole, package: pkg, location, eligibility, minCgpa, requiredSkills, driveDate, lastDate, description, status } = body;

    if (!companyName || !jobRole) {
      return NextResponse.json({ success: false, message: 'Company Name and Job Role are required' }, { status: 400 });
    }

    const newDrive = await PlacementDrive.create({
      companyName: companyName.trim(),
      company: companyName.trim(),
      jobRole: jobRole.trim(),
      role: jobRole.trim(),
      package: pkg || '10 LPA',
      location: location || 'Bangalore / Remote',
      eligibility: eligibility || 'B.Tech / MCA',
      minCgpa: parseFloat(minCgpa) || 7.0,
      requiredSkills: Array.isArray(requiredSkills) ? requiredSkills : (requiredSkills || '').split(',').map((s) => s.trim()).filter(Boolean),
      driveDate: driveDate || new Date().toISOString().split('T')[0],
      lastDate: lastDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      description: description || '',
      status: status || 'Active',
    });

    return NextResponse.json({ success: true, message: 'Placement drive created', drive: newDrive }, { status: 201 });
  } catch (error) {
    console.error('POST /api/admin/drives error:', error);
    return NextResponse.json({ success: false, message: 'Failed to create drive' }, { status: 500 });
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

    if (!id) return NextResponse.json({ success: false, message: 'Drive ID required' }, { status: 400 });

    const updated = await PlacementDrive.findByIdAndUpdate(id, updateData, { new: true });
    return NextResponse.json({ success: true, message: 'Drive updated successfully', drive: updated });
  } catch (error) {
    console.error('PUT /api/admin/drives error:', error);
    return NextResponse.json({ success: false, message: 'Failed to update drive' }, { status: 500 });
  }
}

export async function PATCH(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();
    const { id, status } = await req.json();

    const drive = await PlacementDrive.findByIdAndUpdate(id, { status: status || 'Closed' }, { new: true });
    return NextResponse.json({ success: true, message: `Drive status set to ${drive.status}`, drive });
  } catch (error) {
    console.error('PATCH /api/admin/drives error:', error);
    return NextResponse.json({ success: false, message: 'Failed to update drive status' }, { status: 500 });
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

    if (!id) return NextResponse.json({ success: false, message: 'Drive ID required' }, { status: 400 });

    await PlacementDrive.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: 'Drive deleted successfully' });
  } catch (error) {
    console.error('DELETE /api/admin/drives error:', error);
    return NextResponse.json({ success: false, message: 'Failed to delete drive' }, { status: 500 });
  }
}
