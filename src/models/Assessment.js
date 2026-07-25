import mongoose from 'mongoose';

const AssessmentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    duration: { type: String, required: true },
    totalQuestions: { type: Number, default: 0 },
    submissions: [
      {
        studentId: { type: String },
        score: { type: Number },
        submittedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.models.Assessment || mongoose.model('Assessment', AssessmentSchema);
