import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import Student from '@/models/Student';
import Company from '@/models/Company';
import PlacementDrive from '@/models/PlacementDrive';
import ResumeReview from '@/models/ResumeReview';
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

    const [students, companies, drives, resumeReviews] = await Promise.all([
      Student.find({}).select('-password'),
      Company.find({}),
      PlacementDrive.find({}),
      ResumeReview.find({}),
    ]);

    // Student Placement Breakdown
    const branchStats = {};
    students.forEach((s) => {
      const b = s.department || s.branch || 'CSE';
      if (!branchStats[b]) branchStats[b] = { total: 0, placed: 0 };
      branchStats[b].total += 1;
      if (s.placementStatus === 'Placed') branchStats[b].placed += 1;
    });

    const reportData = {
      summary: {
        totalStudents: students.length,
        totalCompanies: companies.length,
        totalDrives: drives.length,
        totalResumeReviews: resumeReviews.length,
        placedStudents: students.filter((s) => s.placementStatus === 'Placed').length,
      },
      branchStats,
      recentDrives: drives.slice(0, 10),
      topCompanies: companies.slice(0, 10),
    };

    return NextResponse.json({ success: true, reportData });
  } catch (error) {
    console.error('GET /api/admin/reports error:', error);
    return NextResponse.json({ success: false, message: 'Failed to generate report data' }, { status: 500 });
  }
}
