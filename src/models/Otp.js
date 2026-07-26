import mongoose from 'mongoose';

const OtpSchema = new mongoose.Schema(
  {
    identifier: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    otp: {
      type: String,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
      index: { expires: 0 }, // Automatically delete document when expired
    },
  },
  { timestamps: true, collection: 'otps' }
);

export default mongoose.models.Otp || mongoose.model('Otp', OtpSchema);
