import mongoose from 'mongoose';

const ResumeVersionSchema = new mongoose.Schema(
  {
    version: { type: Number, required: true },
    resumeUrl: { type: String, required: true },
    feedback: { type: String, default: '' },
    status: { type: String, default: 'Pending' },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const ResumeReviewSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    studentName: {
      type: String,
      required: true,
    },
    studentEmail: {
      type: String,
      default: '',
    },
    resumeUrl: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected', 'Changes Requested'],
      default: 'Pending',
    },
    feedback: {
      type: String,
      default: '',
    },
    score: {
      type: Number,
      default: 0,
    },
    reviewerName: {
      type: String,
      default: 'Placement Officer (TPO)',
    },
    currentVersion: {
      type: Number,
      default: 1,
    },
    versions: [ResumeVersionSchema],
  },
  { timestamps: true, collection: 'resumeReviews' }
);

export default mongoose.models.ResumeReview || mongoose.model('ResumeReview', ResumeReviewSchema);
