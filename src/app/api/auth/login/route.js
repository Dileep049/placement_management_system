import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { signToken } from '@/utils/jwt';

export async function POST(req) {
  try {
    await dbConnect();
    const { email, password, expectedRole } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: 'Invalid email or password' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    // 1. Check if email exists in MongoDB
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // 2. Compare hashed password using bcrypt
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return NextResponse.json(
        { success: false, message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // 3. Verify role match (do not allow student account to login through admin login or vice versa)
    if (expectedRole) {
      if (expectedRole === 'admin' && user.role !== 'admin') {
        return NextResponse.json(
          { success: false, message: 'Invalid email or password' },
          { status: 401 }
        );
      }

      if (expectedRole === 'student' && user.role !== 'student') {
        return NextResponse.json(
          { success: false, message: 'Invalid email or password' },
          { status: 401 }
        );
      }
    }

    // 4. Generate JWT Token
    const tokenPayload = {
      id: user._id.toString(),
      email: user.email,
      name: user.name,
      role: user.role,
    };

    const token = await signToken(tokenPayload);

    // 5. Create Response & Set HttpOnly Cookies
    const redirectUrl = user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard';

    const response = NextResponse.json(
      {
        success: true,
        message: 'Login successful',
        user: tokenPayload,
        redirectUrl,
      },
      { status: 200 }
    );

    // Set HttpOnly token cookie (7 days expiry)
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    // Set userRole cookie
    response.cookies.set('userRole', user.role, {
      httpOnly: false,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: 'Invalid email or password' },
      { status: 500 }
    );
  }
}