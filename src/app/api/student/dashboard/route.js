import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import PlacementDrive from '@/models/PlacementDrive';
import Company from '@/models/Company';
import Material from '@/models/Material';
import Assessment from '@/models/Assessment';
import Notification from '@/models/Notification';
import { verifyToken } from '@/utils/jwt';

export async function GET(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'student') {
      return NextResponse.json({ success: false, message: 'Forbidden. Student access required.' }, { status: 403 });
    }

    await dbConnect();

    const [
      activeDrives,
      totalCompanies,
      studyMaterials,
      availableAssessments,
      notifications,
    ] = await Promise.all([
      PlacementDrive.find({ status: 'Open' }).sort({ deadline: 1 }).limit(5),
      Company.countDocuments({ status: 'Active' }),
      Material.countDocuments(),
      Assessment.countDocuments({ status: 'Active' }),
      Notification.find({ targetRole: { $in: ['all', 'student'] } }).sort({ createdAt: -1 }).limit(5),
    ]);

    return NextResponse.json(
      {
        success: true,
        stats: {
          activeDrivesCount: activeDrives.length,
          totalCompanies,
          studyMaterials,
          availableAssessments,
        },
        activeDrives,
        notifications,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('GET /api/student/dashboard error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch student dashboard data' }, { status: 500 });
  }
}
