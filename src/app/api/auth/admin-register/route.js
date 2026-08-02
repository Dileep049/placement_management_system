import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/utils/db';
import Admin from '@/models/Admin';
import Student from '@/models/Student';

export async function POST(req) {
  try {
    const { name, email, password } = await req.json();

    // 1. Validation for empty fields
    if (!name || !name.trim()) {
      return NextResponse.json({ success: false, message: 'Name is required' }, { status: 400 });
    }
    if (!email || !email.trim()) {
      return NextResponse.json({ success: false, message: 'Email is required' }, { status: 400 });
    }
    if (!password || !password.trim()) {
      return NextResponse.json({ success: false, message: 'Password is required' }, { status: 400 });
    }

    // 2. Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json({ success: false, message: 'Invalid email format' }, { status: 400 });
    }

    // 3. Strong password validation (at least 8 characters)
    if (password.length < 8) {
      return NextResponse.json(
        { success: false, message: 'Password must be at least 8 characters long' },
        { status: 400 }
      );
    }

    await dbConnect();

    const normalizedEmail = email.trim().toLowerCase();

    // 4. Duplicate email check in both admins and students collections
    const existingAdmin = await Admin.findOne({ email: normalizedEmail });
    if (existingAdmin) {
      return NextResponse.json(
        { success: false, message: 'An account with this email already exists' },
        { status: 400 }
      );
    }

    const existingStudent = await Student.findOne({ email: normalizedEmail });
    if (existingStudent) {
      return NextResponse.json(
        { success: false, message: 'An account with this email already exists as a student' },
        { status: 400 }
      );
    }

    // 5. Password Hashing using bcryptjs
    const hashedPassword = await bcrypt.hash(password, 10);

    // 6. Save Admin account
    const newAdmin = await Admin.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: 'admin',
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Admin account registered successfully. Please login.',
        adminId: newAdmin._id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Admin Register API Error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Server error during admin registration' },
      { status: 500 }
    );
  }
}
