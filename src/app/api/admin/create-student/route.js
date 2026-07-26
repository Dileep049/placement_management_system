import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/utils/db';
import Student from '@/models/Student';
import Admin from '@/models/Admin';
import { verifyToken } from '@/utils/jwt';

export async function POST(req) {
  try {
    // 1. Verify Admin authentication
    const token = req.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json({ success: false, message: 'Unauthorized. Admin login required.' }, { status: 401 });
    }

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden. Access Denied.' }, { status: 403 });
    }

    const body = await req.json();
    const {
      name,
      email,
      password,
      department,
      rollNo,
      year,
      phoneNumber,
      skills,
      resumeUrl,
    } = body;

    // 2. Required Field Validations
    if (!name || !name.trim()) {
      return NextResponse.json({ success: false, message: 'Student name is required' }, { status: 400 });
    }
    if (!email || !email.trim()) {
      return NextResponse.json({ success: false, message: 'Email address is required' }, { status: 400 });
    }
    if (!password || !password.trim()) {
      return NextResponse.json({ success: false, message: 'Password is required' }, { status: 400 });
    }
    if (!department || !department.trim()) {
      return NextResponse.json({ success: false, message: 'Department is required' }, { status: 400 });
    }
    if (!rollNo || !rollNo.trim()) {
      return NextResponse.json({ success: false, message: 'Roll Number is required' }, { status: 400 });
    }
    if (!year || !year.trim()) {
      return NextResponse.json({ success: false, message: 'Academic year is required' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json({ success: false, message: 'Invalid email format' }, { status: 400 });
    }

    await dbConnect();

    const normalizedEmail = email.trim().toLowerCase();

    // 3. Duplicate email validation across students and admins
    const existingStudent = await Student.findOne({ email: normalizedEmail });
    if (existingStudent) {
      return NextResponse.json({ success: false, message: 'A student account with this email already exists' }, { status: 400 });
    }

    const existingAdmin = await Admin.findOne({ email: normalizedEmail });
    if (existingAdmin) {
      return NextResponse.json({ success: false, message: 'An admin account already uses this email' }, { status: 400 });
    }

    // 4. Hash password with bcryptjs
    const hashedPassword = await bcrypt.hash(password, 10);

    // Parse skills array if string
    let parsedSkills = [];
    if (Array.isArray(skills)) {
      parsedSkills = skills;
    } else if (typeof skills === 'string') {
      parsedSkills = skills.split(',').map((s) => s.trim()).filter(Boolean);
    }

    // 5. Create student with role 'student'
    const newStudent = await Student.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      department: department.trim(),
      rollNo: rollNo.trim(),
      year: year.trim(),
      phoneNumber: phoneNumber ? phoneNumber.trim() : '',
      skills: parsedSkills,
      resumeUrl: resumeUrl ? resumeUrl.trim() : '',
      role: 'student',
    });

    const studentResponse = newStudent.toObject();
    delete studentResponse.password;

    return NextResponse.json(
      {
        success: true,
        message: 'Student account created successfully',
        student: studentResponse,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create Student API Error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Server error creating student account' },
      { status: 500 }
    );
  }
}