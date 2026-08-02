import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import Student from '@/models/Student';
import bcrypt from 'bcryptjs';
import { verifyToken } from '@/utils/jwt';

// GET: Fetch students with search, filter (branch, year), and pagination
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
    const branch = searchParams.get('branch') || '';
    const year = searchParams.get('year') || '';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '10', 10);

    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { rollNo: { $regex: search, $options: 'i' } },
      ];
    }

    if (branch) {
      query.$or = [{ department: branch }, { branch: branch }];
    }

    if (year) {
      query.year = year;
    }

    const total = await Student.countDocuments(query);
    const students = await Student.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    return NextResponse.json({
      success: true,
      students,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit) || 1,
      },
    });
  } catch (error) {
    console.error('GET /api/admin/students error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch students' }, { status: 500 });
  }
}

// POST: Add new student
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

    const { name, email, password, department, rollNo, year, phoneNumber, cgpa, skills, resumeUrl, photoUrl } = body;

    if (!name || !email || !password) {
      return NextResponse.json({ success: false, message: 'Name, Email and Password are required' }, { status: 400 });
    }

    const existingStudent = await Student.findOne({ email: email.toLowerCase().trim() });
    if (existingStudent) {
      return NextResponse.json({ success: false, message: 'Student with this email already exists' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newStudent = await Student.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      department: department || 'CSE',
      branch: department || 'CSE',
      rollNo: rollNo || `ROLL-${Date.now().toString().slice(-4)}`,
      year: year || '4th Year',
      phoneNumber: phoneNumber || '',
      cgpa: parseFloat(cgpa) || 8.0,
      skills: Array.isArray(skills) ? skills : (skills || '').split(',').map((s) => s.trim()).filter(Boolean),
      resumeUrl: resumeUrl || '',
      photoUrl: photoUrl || '',
      role: 'student',
    });

    return NextResponse.json({ success: true, message: 'Student created successfully', student: newStudent }, { status: 201 });
  } catch (error) {
    console.error('POST /api/admin/students error:', error);
    return NextResponse.json({ success: false, message: error.message || 'Failed to create student' }, { status: 500 });
  }
}

// PUT: Edit student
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

    const { id, name, department, rollNo, year, phoneNumber, cgpa, skills, resumeUrl, photoUrl, password } = body;

    if (!id) {
      return NextResponse.json({ success: false, message: 'Student ID is required' }, { status: 400 });
    }

    const updateFields = {
      name,
      department,
      branch: department,
      rollNo,
      year,
      phoneNumber,
      cgpa: parseFloat(cgpa),
      skills: Array.isArray(skills) ? skills : (skills || '').split(',').map((s) => s.trim()).filter(Boolean),
      resumeUrl,
      photoUrl,
    };

    if (password && password.trim()) {
      updateFields.password = await bcrypt.hash(password, 10);
    }

    const updated = await Student.findByIdAndUpdate(id, updateFields, { new: true }).select('-password');

    return NextResponse.json({ success: true, message: 'Student updated successfully', student: updated });
  } catch (error) {
    console.error('PUT /api/admin/students error:', error);
    return NextResponse.json({ success: false, message: 'Failed to update student' }, { status: 500 });
  }
}

// DELETE: Remove student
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

    if (!id) {
      return NextResponse.json({ success: false, message: 'Student ID required' }, { status: 400 });
    }

    await Student.findByIdAndDelete(id);

    return NextResponse.json({ success: true, message: 'Student deleted successfully' });
  } catch (error) {
    console.error('DELETE /api/admin/students error:', error);
    return NextResponse.json({ success: false, message: 'Failed to delete student' }, { status: 500 });
  }
}
