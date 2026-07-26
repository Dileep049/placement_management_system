import mongoose from 'mongoose';

const PlacementDriveSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Drive title is required'],
      trim: true,
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    role: {
      type: String,
      trim: true,
    },
    eligibility: {
      type: String,
      trim: true,
    },
    deadline: {
      type: Date,
    },
    salaryPackage: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ['Open', 'Closed', 'Upcoming'],
      default: 'Open',
    },
    applicantsCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true, collection: 'placementdrives' }
);

export default mongoose.models.PlacementDrive || mongoose.model('PlacementDrive', PlacementDriveSchema);
