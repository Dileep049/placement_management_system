import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import Otp from '@/models/Otp';

export async function POST(req) {
  try {
    const { identifier, otp } = await req.json();

    if (!identifier || !otp) {
      return NextResponse.json({ success: false, message: 'Identifier and OTP code are required.' }, { status: 400 });
    }

    await dbConnect();

    const otpRecord = await Otp.findOne({
      identifier: identifier.trim().toLowerCase(),
      otp: otp.trim(),
    });

    if (!otpRecord) {
      return NextResponse.json({ success: false, message: 'Invalid OTP code. Please check and try again.' }, { status: 400 });
    }

    if (new Date() > otpRecord.expiresAt) {
      return NextResponse.json({ success: false, message: 'OTP code has expired. Please request a new OTP.' }, { status: 400 });
    }

    return NextResponse.json(
      { success: true, message: 'OTP verified successfully.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Verify OTP API Error:', error);
    return NextResponse.json({ success: false, message: 'Server error verifying OTP.' }, { status: 500 });
  }
}
