import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import PlacementDrive from '@/models/PlacementDrive';
import Student from '@/models/Student';
import Application from '@/models/Application';
import Notification from '@/models/Notification';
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

    const [drives, myApplications] = await Promise.all([
      PlacementDrive.find({ status: { $ne: 'Closed' } }).sort({ driveDate: 1 }),
      Application.find({ studentId: payload.id }),
    ]);

    // Map application statuses to drives
    const appliedDriveIds = new Set(myApplications.map((app) => app.driveId.toString()));
    const driveApplicationsMap = {};
    myApplications.forEach((app) => {
      driveApplicationsMap[app.driveId.toString()] = app.status;
    });

    const enrichedDrives = drives.map((d) => ({
      ...d.toObject(),
      hasApplied: appliedDriveIds.has(d._id.toString()),
      myApplicationStatus: driveApplicationsMap[d._id.toString()] || null,
    }));

    return NextResponse.json({ success: true, drives: enrichedDrives, myApplications });
  } catch (error) {
    console.error('GET /api/student/drives error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch drives' }, { status: 500 });
  }
}

// POST: Apply to placement drive
export async function POST(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'student') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();
    const { driveId } = await req.json();

    if (!driveId) return NextResponse.json({ success: false, message: 'Drive ID required' }, { status: 400 });

    const [student, drive] = await Promise.all([
      Student.findById(payload.id),
      PlacementDrive.findById(driveId),
    ]);

    if (!drive) return NextResponse.json({ success: false, message: 'Placement drive not found' }, { status: 404 });
    if (drive.status === 'Closed') return NextResponse.json({ success: false, message: 'This placement drive is closed' }, { status: 400 });

    // Check if already applied
    const existingApp = await Application.findOne({ studentId: student._id, driveId: drive._id });
    if (existingApp) {
      return NextResponse.json({ success: false, message: 'You have already applied for this drive' }, { status: 400 });
    }

    // Create Application
    const application = await Application.create({
      studentId: student._id,
      studentName: student.name,
      studentEmail: student.email,
      rollNo: student.rollNo || '',
      department: student.department || student.branch || '',
      driveId: drive._id,
      companyName: drive.companyName || drive.company,
      jobRole: drive.jobRole || drive.role,
      package: drive.package || '',
      status: 'Applied',
    });

    // Update applicants array on PlacementDrive
    if (!drive.applicants) drive.applicants = [];
    drive.applicants.push({
      studentId: student._id,
      studentName: student.name,
      studentEmail: student.email,
      status: 'Applied',
    });
    await drive.save();

    return NextResponse.json({ success: true, message: `Successfully applied to ${drive.companyName || drive.company}!`, application });
  } catch (error) {
    console.error('POST /api/student/drives error:', error);
    return NextResponse.json({ success: false, message: 'Failed to submit drive application' }, { status: 500 });
  }
}

// DELETE: Withdraw application
export async function DELETE(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'student') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();
    const { searchParams } = new URL(req.url);
    const driveId = searchParams.get('driveId');

    if (!driveId) return NextResponse.json({ success: false, message: 'Drive ID required' }, { status: 400 });

    await Application.findOneAndDelete({ studentId: payload.id, driveId });

    // Remove candidate from PlacementDrive applicants array
    const drive = await PlacementDrive.findById(driveId);
    if (drive && drive.applicants) {
      drive.applicants = drive.applicants.filter((a) => a.studentId.toString() !== payload.id);
      await drive.save();
    }

    return NextResponse.json({ success: true, message: 'Application withdrawn successfully' });
  } catch (error) {
    console.error('DELETE /api/student/drives error:', error);
    return NextResponse.json({ success: false, message: 'Failed to withdraw application' }, { status: 500 });
  }
}
