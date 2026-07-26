import mongoose from 'mongoose';

const AssessmentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    subject: {
      type: String,
      trim: true,
    },
    duration: {
      type: Number,
      default: 60,
    },
    totalQuestions: {
      type: Number,
      default: 10,
    },
    totalMarks: {
      type: Number,
      default: 100,
    },
    passingMarks: {
      type: Number,
      default: 40,
    },
    status: {
      type: String,
      enum: ['Active', 'Draft', 'Archived'],
      default: 'Active',
    },
  },
  { timestamps: true, collection: 'assessments' }
);

export default mongoose.models.Assessment || mongoose.model('Assessment', AssessmentSchema);
