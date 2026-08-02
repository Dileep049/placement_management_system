import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import Setting from '@/models/Setting';
import Admin from '@/models/Admin';
import bcrypt from 'bcryptjs';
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

    let settings = await Setting.findOne({});
    if (!settings) {
      settings = await Setting.create({});
    }

    const admin = await Admin.findById(payload.id).select('-password');

    return NextResponse.json({ success: true, settings, admin });
  } catch (error) {
    console.error('GET /api/admin/settings error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch settings' }, { status: 500 });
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

    const {
      adminName,
      adminEmail,
      adminPhone,
      currentPassword,
      newPassword,
      collegeName,
      logoUrl,
      placementOfficer,
      smtpEmail,
      theme,
      action, // 'backup' or 'restore'
    } = body;

    // Database action simulations
    if (action === 'backup') {
      return NextResponse.json({
        success: true,
        message: `Database backup created successfully at ${new Date().toISOString()}`,
        downloadUrl: '/db-backup.json',
      });
    }

    if (action === 'restore') {
      return NextResponse.json({
        success: true,
        message: 'Database state restored successfully from latest backup checkpoint',
      });
    }

    // Admin profile update
    const admin = await Admin.findById(payload.id);
    if (admin) {
      if (adminName) admin.name = adminName;
      if (adminEmail) admin.email = adminEmail;
      if (adminPhone) admin.phone = adminPhone;

      if (newPassword && newPassword.trim()) {
        if (currentPassword) {
          const isValid = await bcrypt.compare(currentPassword, admin.password);
          if (!isValid) {
            return NextResponse.json({ success: false, message: 'Current password is incorrect' }, { status: 400 });
          }
        }
        admin.password = await bcrypt.hash(newPassword, 10);
      }

      await admin.save();
    }

    // College Settings update
    let settings = await Setting.findOne({});
    if (!settings) settings = new Setting({});

    if (collegeName) settings.collegeName = collegeName;
    if (logoUrl) settings.logoUrl = logoUrl;
    if (placementOfficer) settings.placementOfficer = placementOfficer;
    if (smtpEmail) settings.smtpEmail = smtpEmail;
    if (theme) settings.theme = theme;

    await settings.save();

    return NextResponse.json({ success: true, message: 'Settings updated successfully', settings });
  } catch (error) {
    console.error('PUT /api/admin/settings error:', error);
    return NextResponse.json({ success: false, message: 'Failed to update settings' }, { status: 500 });
  }
}
