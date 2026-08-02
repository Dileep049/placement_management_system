import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import Student from '@/models/Student';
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

    const student = await Student.findById(payload.id).select('-password');
    return NextResponse.json({ success: true, student });
  } catch (error) {
    console.error('GET /api/student/profile error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch profile' }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'student') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();
    const body = await req.json();

    const { name, phoneNumber, skills, address, github, linkedin, portfolio, photoUrl, resumeUrl } = body;

    // Filter editable fields ONLY (Admin locks rollNo, department/branch, year, email)
    const updateData = {};
    if (name) updateData.name = name;
    if (phoneNumber !== undefined) updateData.phoneNumber = phoneNumber;
    if (skills !== undefined) {
      updateData.skills = Array.isArray(skills) ? skills : (skills || '').split(',').map((s) => s.trim()).filter(Boolean);
    }
    if (address !== undefined) updateData.address = address;
    if (github !== undefined) updateData.github = github;
    if (linkedin !== undefined) updateData.linkedin = linkedin;
    if (portfolio !== undefined) updateData.portfolio = portfolio;
    if (photoUrl !== undefined) updateData.photoUrl = photoUrl;
    if (resumeUrl !== undefined) updateData.resumeUrl = resumeUrl;

    const student = await Student.findByIdAndUpdate(payload.id, updateData, { new: true }).select('-password');

    return NextResponse.json({ success: true, message: 'Profile updated successfully', student });
  } catch (error) {
    console.error('PUT /api/student/profile error:', error);
    return NextResponse.json({ success: false, message: 'Failed to update profile' }, { status: 500 });
  }
}
