import mongoose from 'mongoose';

const SettingSchema = new mongoose.Schema(
  {
    collegeName: { type: String, default: 'Institute of Technology & Science' },
    logoUrl: { type: String, default: '' },
    placementOfficer: { type: String, default: 'Dr. A. K. Sharma' },
    smtpEmail: { type: String, default: 'tpo@institution.edu' },
    smtpHost: { type: String, default: 'smtp.institution.edu' },
    smtpPort: { type: Number, default: 587 },
    theme: { type: String, enum: ['dark', 'light'], default: 'dark' },
  },
  { timestamps: true, collection: 'settings' }
);

export default mongoose.models.Setting || mongoose.model('Setting', SettingSchema);
