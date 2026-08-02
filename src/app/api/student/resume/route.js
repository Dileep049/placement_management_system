import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import ResumeReview from '@/models/ResumeReview';
import Student from '@/models/Student';
import { verifyToken } from '@/utils/jwt';

export async function GET(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'student') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();

    const review = await ResumeReview.findOne({ studentId: payload.id });
    return NextResponse.json({ success: true, review });
  } catch (error) {
    console.error('GET /api/student/resume error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch resume status' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'student') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();
    const { resumeUrl } = await req.json();

    if (!resumeUrl || !resumeUrl.trim()) {
      return NextResponse.json({ success: false, message: 'Resume document URL is required' }, { status: 400 });
    }

    const student = await Student.findById(payload.id);
    if (!student) return NextResponse.json({ success: false, message: 'Student not found' }, { status: 404 });

    student.resumeUrl = resumeUrl.trim();
    await student.save();

    let review = await ResumeReview.findOne({ studentId: student._id });

    if (!review) {
      review = await ResumeReview.create({
        studentId: student._id,
        studentName: student.name,
        studentEmail: student.email,
        resumeUrl: resumeUrl.trim(),
        status: 'Pending',
        currentVersion: 1,
        versions: [
          {
            version: 1,
            resumeUrl: resumeUrl.trim(),
            feedback: 'Initial candidate resume submission',
            status: 'Pending',
            createdAt: new Date(),
          },
        ],
      });
    } else {
      const nextVer = (review.versions?.length || 0) + 1;
      review.resumeUrl = resumeUrl.trim();
      review.status = 'Pending';
      review.currentVersion = nextVer;
      review.versions.push({
        version: nextVer,
        resumeUrl: resumeUrl.trim(),
        feedback: `Student updated resume (Version ${nextVer})`,
        status: 'Pending',
        createdAt: new Date(),
      });
      await review.save();
    }

    return NextResponse.json({
      success: true,
      message: 'Resume submitted for Admin review!',
      review,
    });
  } catch (error) {
    console.error('POST /api/student/resume error:', error);
    return NextResponse.json({ success: false, message: 'Failed to upload resume' }, { status: 500 });
  }
}
