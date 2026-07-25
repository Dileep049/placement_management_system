import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { verifyToken } from '@/utils/jwt';

export async function POST(req) {
  try {
    // 1. Verify Admin JWT Authorization
    const token = req.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized. Login required.' },
        { status: 401 }
      );
    }

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized. Admin access required.' },
        { status: 403 }
      );
    }

    await dbConnect();
    const { name, email, password, rollNo, branch, cgpa } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, message: 'Name, email, and password are required.' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Check if student email already exists
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return NextResponse.json(
        { success: false, message: 'Student already exists.' },
        { status: 400 }
      );
    }

    // Hash student password using bcrypt
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create Student Account (Role automatically set to "student")
    const newStudent = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: 'student',
      rollNo: rollNo?.trim() || '',
      branch: branch?.trim() || '',
      cgpa: cgpa?.trim() || '',
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Student account created successfully!',
        student: {
          id: newStudent._id,
          name: newStudent.name,
          email: newStudent.email,
          role: newStudent.role,
          rollNo: newStudent.rollNo,
          branch: newStudent.branch,
          cgpa: newStudent.cgpa,
          createdAt: newStudent.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create student error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}