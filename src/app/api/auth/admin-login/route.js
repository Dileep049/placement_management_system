import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/utils/db';
import Admin from '@/models/Admin';
import Student from '@/models/Student';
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

    // Check if email exists in Admin collection
    const admin = await Admin.findOne({ email: normalizedEmail });

    if (!admin) {
      // Check if it belongs to a Student instead
      const student = await Student.findOne({ email: normalizedEmail });
      if (student) {
        return NextResponse.json({ success: false, message: 'Access Denied' }, { status: 403 });
      }
      return NextResponse.json({ success: false, message: 'Invalid Email' }, { status: 401 });
    }

    // Role verification
    if (admin.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Access Denied' }, { status: 403 });
    }

    // Password verification
    const isPasswordValid = await bcrypt.compare(password, admin.password);
    if (!isPasswordValid) {
      return NextResponse.json({ success: false, message: 'Invalid Password' }, { status: 401 });
    }

    // Generate JWT Token
    const tokenPayload = {
      id: admin._id.toString(),
      name: admin.name,
      email: admin.email,
      role: 'admin',
    };

    const token = await signToken(tokenPayload);

    const response = NextResponse.json(
      {
        success: true,
        message: 'Login successful',
        user: {
          id: admin._id,
          name: admin.name,
          email: admin.email,
          role: 'admin',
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
    console.error('Admin Login API Error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Server error during admin login' },
      { status: 500 }
    );
  }
}
