import mongoose from 'mongoose';

const ReportSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Report title is required'],
      trim: true,
    },
    category: {
      type: String,
      enum: ['Placement Statistics', 'Student Performance', 'Company Recruitment', 'Assessment Analytics'],
      default: 'Placement Statistics',
    },
    data: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    generatedBy: {
      type: String,
      default: 'System Admin',
    },
    period: {
      type: String,
      default: '2025-2026 Academic Year',
    },
  },
  { timestamps: true, collection: 'reports' }
);

export default mongoose.models.Report || mongoose.model('Report', ReportSchema);
