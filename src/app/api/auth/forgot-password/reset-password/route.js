import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/utils/db';
import Student from '@/models/Student';
import Admin from '@/models/Admin';
import Otp from '@/models/Otp';

export async function POST(req) {
  try {
    const { identifier, otp, newPassword } = await req.json();

    if (!identifier || !otp || !newPassword) {
      return NextResponse.json(
        { success: false, message: 'All fields are required.' },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { success: false, message: 'Password must be at least 6 characters long.' },
        { status: 400 }
      );
    }

    await dbConnect();

    const normalizedIdentifier = identifier.trim().toLowerCase();

    // Verify OTP first
    const otpRecord = await Otp.findOne({
      identifier: normalizedIdentifier,
      otp: otp.trim(),
    });

    if (!otpRecord || new Date() > otpRecord.expiresAt) {
      return NextResponse.json(
        { success: false, message: 'Invalid or expired OTP session. Please restart recovery.' },
        { status: 400 }
      );
    }

    // Hash new password using bcryptjs
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update in Student collection first, or Admin collection
    let updated = await Student.findOneAndUpdate(
      { email: normalizedIdentifier },
      { password: hashedPassword }
    );

    if (!updated) {
      updated = await Admin.findOneAndUpdate(
        { email: normalizedIdentifier },
        { password: hashedPassword }
      );
    }

    if (!updated) {
      return NextResponse.json(
        { success: false, message: 'Failed to update user password.' },
        { status: 404 }
      );
    }

    // Clean up OTP record
    await Otp.deleteMany({ identifier: normalizedIdentifier });

    return NextResponse.json(
      { success: true, message: 'Password reset successfully! You can now log in with your new password.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Reset Password API Error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Server error while resetting password.' },
      { status: 500 }
    );
  }
}
