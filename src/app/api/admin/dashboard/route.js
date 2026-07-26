import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import Student from '@/models/Student';
import PlacementDrive from '@/models/PlacementDrive';
import Company from '@/models/Company';
import Material from '@/models/Material';
import Assessment from '@/models/Assessment';
import Report from '@/models/Report';
import { verifyToken } from '@/utils/jwt';

export async function GET(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden. Admin access required.' }, { status: 403 });
    }

    await dbConnect();

    const [
      totalStudents,
      totalDrives,
      totalCompanies,
      totalMaterials,
      totalAssessments,
      totalReports,
      recentStudents,
      recentDrives,
    ] = await Promise.all([
      Student.countDocuments(),
      PlacementDrive.countDocuments(),
      Company.countDocuments(),
      Material.countDocuments(),
      Assessment.countDocuments(),
      Report.countDocuments(),
      Student.find({}).select('-password').sort({ createdAt: -1 }).limit(5),
      PlacementDrive.find({}).sort({ createdAt: -1 }).limit(5),
    ]);

    return NextResponse.json(
      {
        success: true,
        stats: {
          totalStudents,
          totalDrives,
          totalCompanies,
          totalMaterials,
          totalAssessments,
          totalReports,
        },
        recentStudents,
        recentDrives,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('GET /api/admin/dashboard error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch dashboard metrics' }, { status: 500 });
  }
}
