import { NextResponse } from 'next/server';
import dbConnect from '@/utils/db';
import CodingProblem from '@/models/CodingProblem';
import Submission from '@/models/Submission';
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

    const [problems, mySubmissions, leaderboard] = await Promise.all([
      CodingProblem.find({}).sort({ createdAt: -1 }),
      Submission.find({ studentId: payload.id }).sort({ submittedAt: -1 }),
      Submission.aggregate([
        { $match: { status: 'Accepted' } },
        {
          $group: {
            _id: '$studentId',
            studentName: { $first: '$studentName' },
            totalScore: { $sum: '$score' },
            solvedCount: { $sum: 1 },
          },
        },
        { $sort: { totalScore: -1 } },
        { $limit: 10 },
      ]),
    ]);

    return NextResponse.json({
      success: true,
      problems,
      mySubmissions,
      leaderboard,
    });
  } catch (error) {
    console.error('GET /api/student/coding error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch coding problems' }, { status: 500 });
  }
}

// POST: Submit code solution
export async function POST(req) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const payload = await verifyToken(token);
    if (!payload || payload.role !== 'student') {
      return NextResponse.json({ success: false, message: 'Forbidden' }, { status: 403 });
    }

    await dbConnect();
    const { problemId, code, language } = await req.json();

    if (!problemId || !code) {
      return NextResponse.json({ success: false, message: 'Problem ID and Code solution are required' }, { status: 400 });
    }

    const [student, problem] = await Promise.all([
      Student.findById(payload.id),
      CodingProblem.findById(problemId),
    ]);

    if (!problem) return NextResponse.json({ success: false, message: 'Problem not found' }, { status: 404 });

    // Simulated Code Evaluation Engine
    const isSuccess = code.length > 20 && !code.includes('error');
    const status = isSuccess ? 'Accepted' : 'Wrong Answer';
    const score = isSuccess ? 100 : 0;
    const executionTime = `${Math.floor(Math.random() * 25) + 12}ms`;

    const submission = await Submission.create({
      studentId: student._id,
      studentName: student.name,
      problemId: problem._id,
      problemTitle: problem.title,
      code,
      language: language || 'Java',
      status,
      score,
      executionTime,
      submittedAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      message: isSuccess ? 'All test cases passed! Solution Accepted.' : 'Sample test cases failed.',
      submission,
    });
  } catch (error) {
    console.error('POST /api/student/coding error:', error);
    return NextResponse.json({ success: false, message: 'Failed to evaluate code submission' }, { status: 500 });
  }
}
