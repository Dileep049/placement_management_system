import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import User from '@/models/User';

export async function GET() {
  try {
    await dbConnect();
    const adminUser = await User.findOne({ role: 'admin' });
    return NextResponse.json(
      { success: true, adminExists: !!adminUser },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
