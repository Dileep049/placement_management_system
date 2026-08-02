import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/utils/db';
import Student from '@/models/Student';
import Admin from '@/models/Admin';
import { signToken } from '@/utils/jwt';

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    if (!email || !email.trim()) {
      return NextResponse.json({ success: false, message: 'Invalid Email' }, { status: 401 });
    }
    if (!password || !password.trim()) {
      return NextResponse.json({ success: false, message: 'Invalid Password' }, { status: 401 });
    }

    await dbConnect();

    const normalizedEmail = email.trim().toLowerCase();

    // Check if email exists in Student collection
    const student = await Student.findOne({ email: normalizedEmail });

    if (!student) {
      // Check if it belongs to an Admin instead
      const admin = await Admin.findOne({ email: normalizedEmail });
      if (admin) {
        return NextResponse.json({ success: false, message: 'Access Denied' }, { status: 403 });
      }
      return NextResponse.json({ success: false, message: 'Invalid Email' }, { status: 401 });
    }

    // Role verification: Student must never be admin
    if (student.role === 'admin') {
      return NextResponse.json({ success: false, message: 'Access Denied' }, { status: 403 });
    }

    // Password verification
    const isPasswordValid = await bcrypt.compare(password, student.password);
    if (!isPasswordValid) {
      return NextResponse.json({ success: false, message: 'Invalid Password' }, { status: 401 });
    }

    // Generate JWT Token
    const tokenPayload = {
      id: student._id.toString(),
      name: student.name,
      email: student.email,
      role: 'student',
    };

    const token = await signToken(tokenPayload);

    const response = NextResponse.json(
      {
        success: true,
        message: 'Login successful',
        user: {
          id: student._id,
          name: student.name,
          email: student.email,
          role: 'student',
        },
      },
      { status: 200 }
    );

    // Set HTTP Only Cookie
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Student Login API Error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Server error during student login' },
      { status: 500 }
    );
  }
}
