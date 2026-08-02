import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import Student from '@/models/Student';
import Admin from '@/models/Admin';
import Otp from '@/models/Otp';

export async function POST(req) {
  try {
    const { identifier } = await req.json();

    if (!identifier || !identifier.trim()) {
      return NextResponse.json(
        { success: false, message: 'Please enter your registered student email or mobile number.' },
        { status: 400 }
      );
    }

    await dbConnect();

    const query = identifier.trim().toLowerCase();

    // Check in Student collection first, fallback to Admin collection
    let user = await Student.findOne({
      $or: [{ email: query }, { phoneNumber: query }, { rollNo: query }],
    });

    if (!user) {
      user = await Admin.findOne({ email: query });
    }

    if (!user) {
      return NextResponse.json(
        { success: false, message: 'No registered student account found matching this identifier.' },
        { status: 404 }
      );
    }

    // Generate 6-digit random OTP
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();

    // Remove any existing OTP for this user identifier
    await Otp.deleteMany({ identifier: user.email });

    // Store new OTP in MongoDB with 10-minute expiry
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
    await Otp.create({
      identifier: user.email,
      otp: generatedOtp,
      expiresAt,
    });

    // Mask phone number or email for SMS simulation message
    const phone = user.phoneNumber || 'Registered Mobile';
    const maskedPhone = phone.length > 4 ? `******${phone.slice(-4)}` : '******968';

    console.log(`[SMS Gateway Simulated] OTP ${generatedOtp} sent to mobile number ${phone} for ${user.email}`);

    return NextResponse.json(
      {
        success: true,
        message: `6-digit OTP sent successfully to registered mobile number (${maskedPhone})`,
        maskedContact: maskedPhone,
        identifier: user.email,
        demoOtp: generatedOtp, // Provided for easy testing & demonstration
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Send OTP API Error:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Server error while sending OTP.' },
      { status: 500 }
    );
  }
}
