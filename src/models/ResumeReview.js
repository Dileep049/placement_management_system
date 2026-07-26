import mongoose from 'mongoose';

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
    resumeUrl: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['Pending', 'Reviewed', 'Rejected'],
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
      default: 'Placement Admin',
    },
  },
  { timestamps: true, collection: 'resumeReviews' }
);

export default mongoose.models.ResumeReview || mongoose.model('ResumeReview', ResumeReviewSchema);
