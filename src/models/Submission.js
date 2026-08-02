import mongoose from 'mongoose';

const SubmissionSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    studentName: { type: String, required: true },
    problemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CodingProblem',
      required: true,
    },
    problemTitle: { type: String, required: true },
    code: { type: String, required: true },
    language: { type: String, default: 'Java' },
    status: {
      type: String,
      enum: ['Accepted', 'Wrong Answer', 'Compile Error', 'Time Limit Exceeded'],
      default: 'Accepted',
    },
    score: { type: Number, default: 100 },
    executionTime: { type: String, default: '12ms' },
    submittedAt: { type: Date, default: Date.now },
  },
  { timestamps: true, collection: 'submissions' }
);

export default mongoose.models.Submission || mongoose.model('Submission', SubmissionSchema);
