import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import Student from '@/models/Student';
import PlacementDrive from '@/models/PlacementDrive';
import Application from '@/models/Application';
import Material from '@/models/Material';
import CodingProblem from '@/models/CodingProblem';
import Submission from '@/models/Submission';
import ResumeReview from '@/models/ResumeReview';
import Notification from '@/models/Notification';
import Bookmark from '@/models/Bookmark';
import { verifyToken } from '@/utils/jwt';

export async function GET(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'student') {
      return NextResponse.json({ success: false, message: 'Forbidden. Student access required.' }, { status: 403 });
    }

    await dbConnect();

    const student = await Student.findById(payload.id).select('-password');
    if (!student) {
      return NextResponse.json({ success: false, message: 'Student account not found' }, { status: 404 });
    }

    const [
      upcomingDrives,
      appliedApplications,
      resumeReview,
      recentSubmissions,
      notifications,
      bookmarksCount,
      materials,
    ] = await Promise.all([
      PlacementDrive.find({ status: 'Active' }).sort({ driveDate: 1 }).limit(5),
      Application.find({ studentId: student._id }).sort({ appliedAt: -1 }),
      ResumeReview.findOne({ studentId: student._id }),
      Submission.find({ studentId: student._id }).sort({ submittedAt: -1 }),
      Notification.find({ studentId: student._id }).sort({ createdAt: -1 }).limit(10),
      Bookmark.countDocuments({ studentId: student._id }),
      Material.find({}).sort({ createdAt: -1 }).limit(4),
    ]);

    // Compute stats
    const codingScore = recentSubmissions.reduce((sum, sub) => sum + (sub.score || 0), 0);
    const appliedCount = appliedApplications.length;

    // Calculate profile completion percentage
    let completedFields = 0;
    const totalFields = 6;
    if (student.name) completedFields++;
    if (student.email) completedFields++;
    if (student.phoneNumber) completedFields++;
    if (student.skills && student.skills.length > 0) completedFields++;
    if (student.resumeUrl) completedFields++;
    if (student.photoUrl) completedFields++;
    const profileCompletion = Math.round((completedFields / totalFields) * 100);

    return NextResponse.json({
      success: true,
      student,
      stats: {
        upcomingDrivesCount: upcomingDrives.length,
        appliedCount,
        codingScore,
        resumeStatus: resumeReview?.status || (student.resumeUrl ? 'Under Review' : 'Pending Upload'),
        bookmarksCount,
        profileCompletion,
      },
      upcomingDrives,
      appliedApplications,
      resumeReview,
      recentSubmissions,
      notifications,
      materials,
    });
  } catch (error) {
    console.error('GET /api/student/dashboard error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch student dashboard metrics' }, { status: 500 });
  }
}
