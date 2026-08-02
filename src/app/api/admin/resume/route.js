import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import ResumeReview from '@/models/ResumeReview';
import Notification from '@/models/Notification';
import { verifyToken } from '@/utils/jwt';

export async function GET(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();

    const reviews = await ResumeReview.find({}).sort({ updatedAt: -1 });
    return NextResponse.json({ success: true, reviews });
  } catch (error) {
    console.error('GET /api/admin/resume error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch resume reviews' }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();
    const body = await req.json();

    const { id, status, feedback, score } = body;

    if (!id || !status) {
      return NextResponse.json({ success: false, message: 'Review ID and status required' }, { status: 400 });
    }

    const review = await ResumeReview.findById(id);
    if (!review) {
      return NextResponse.json({ success: false, message: 'Review not found' }, { status: 404 });
    }

    review.status = status;
    review.feedback = feedback || review.feedback;
    if (score !== undefined) review.score = score;

    // Push version entry to history
    review.versions.push({
      version: review.versions.length + 1,
      resumeUrl: review.resumeUrl,
      feedback: feedback || '',
      status: status,
      createdAt: new Date(),
    });

    review.currentVersion = review.versions.length;
    await review.save();

    // Create notification for student
    try {
      await Notification.create({
        studentId: review.studentId,
        title: `Resume Review Updated: ${status}`,
        message: `Admin review for your resume has been set to '${status}'. Feedback: ${feedback || 'None'}`,
        type: 'resume',
      });
    } catch (notifErr) {
      console.warn('Could not create notification:', notifErr);
    }

    return NextResponse.json({ success: true, message: `Resume status set to ${status}`, review });
  } catch (error) {
    console.error('PUT /api/admin/resume error:', error);
    return NextResponse.json({ success: false, message: 'Failed to update resume review' }, { status: 500 });
  }
}
