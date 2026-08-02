import mongoose from 'mongoose';

const ApplicationSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    studentName: { type: String, required: true },
    studentEmail: { type: String, required: true },
    rollNo: { type: String, default: '' },
    department: { type: String, default: '' },
    driveId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'PlacementDrive',
      required: true,
    },
    companyName: { type: String, required: true },
    jobRole: { type: String, required: true },
    package: { type: String, default: '' },
    status: {
      type: String,
      enum: ['Applied', 'Shortlisted', 'Selected', 'Rejected', 'Closed'],
      default: 'Applied',
    },
    appliedAt: { type: Date, default: Date.now },
  },
  { timestamps: true, collection: 'applications' }
);

export default mongoose.models.Application || mongoose.model('Application', ApplicationSchema);
