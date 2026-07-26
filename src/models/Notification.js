import mongoose from 'mongoose';

const NotificationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
    },
    targetRole: {
      type: String,
      enum: ['all', 'student', 'admin'],
      default: 'all',
    },
    type: {
      type: String,
      enum: ['info', 'warning', 'success', 'urgent'],
      default: 'info',
    },
    isRead: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true, collection: 'notifications' }
);

export default mongoose.models.Notification || mongoose.model('Notification', NotificationSchema);
