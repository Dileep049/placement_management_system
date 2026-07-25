import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import Assessment from '@/models/Assessment';

export async function GET() {
  try {
    await dbConnect();
    const assessments = await Assessment.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, assessments }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    const newAssessment = await Assessment.create(body);
    return NextResponse.json(
      { success: true, message: 'Assessment created successfully', assessment: newAssessment },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}