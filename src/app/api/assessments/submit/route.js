import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import Assessment from '@/models/Assessment';

export async function POST(request) {
  try {
    await dbConnect();
    const { assessmentId, studentId, score } = await request.json();

    const assessment = await Assessment.findById(assessmentId);
    if (!assessment) {
      return NextResponse.json({ success: false, message: 'Assessment not found' }, { status: 404 });
    }

    assessment.submissions.push({
      studentId,
      score,
      submittedAt: new Date(),
    });

    await assessment.save();

    return NextResponse.json({ success: true, message: 'Assessment submitted successfully' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}