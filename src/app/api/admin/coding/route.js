import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import CodingProblem from '@/models/CodingProblem';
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

    const problems = await CodingProblem.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, problems });
  } catch (error) {
    console.error('GET /api/admin/coding error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch coding problems' }, { status: 500 });
  }
}

export async function POST(req) {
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
      title,
      difficulty,
      description,
      constraints,
      inputFormat,
      outputFormat,
      sampleInput,
      sampleOutput,
      hiddenTestCases,
      starterCode,
      supportedLanguages,
    } = body;

    if (!title || !description) {
      return NextResponse.json({ success: false, message: 'Title and Description are required' }, { status: 400 });
    }

    const newProblem = await CodingProblem.create({
      title: title.trim(),
      difficulty: difficulty || 'Medium',
      description: description.trim(),
      constraints: constraints || '',
      inputFormat: inputFormat || '',
      outputFormat: outputFormat || '',
      sampleInput: sampleInput || '',
      sampleOutput: sampleOutput || '',
      hiddenTestCases: hiddenTestCases || [],
      starterCode: starterCode || '// Write code here\n',
      supportedLanguages: supportedLanguages || ['Java', 'Python', 'C++', 'JavaScript'],
    });

    return NextResponse.json({ success: true, message: 'Coding problem created successfully', problem: newProblem }, { status: 201 });
  } catch (error) {
    console.error('POST /api/admin/coding error:', error);
    return NextResponse.json({ success: false, message: 'Failed to create coding problem' }, { status: 500 });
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
    const { id, ...updateData } = body;

    if (!id) return NextResponse.json({ success: false, message: 'Problem ID required' }, { status: 400 });

    const updated = await CodingProblem.findByIdAndUpdate(id, updateData, { new: true });
    return NextResponse.json({ success: true, message: 'Problem updated successfully', problem: updated });
  } catch (error) {
    console.error('PUT /api/admin/coding error:', error);
    return NextResponse.json({ success: false, message: 'Failed to update problem' }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) return NextResponse.json({ success: false, message: 'Problem ID required' }, { status: 400 });

    await CodingProblem.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: 'Problem deleted successfully' });
  } catch (error) {
    console.error('DELETE /api/admin/coding error:', error);
    return NextResponse.json({ success: false, message: 'Failed to delete problem' }, { status: 500 });
  }
}
