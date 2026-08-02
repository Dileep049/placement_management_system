import mongoose from 'mongoose';

const BookmarkSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    targetType: {
      type: String,
      enum: ['company', 'material', 'drive', 'problem'],
      required: true,
    },
    targetId: { type: String, required: true },
    title: { type: String, required: true },
    meta: { type: String, default: '' },
  },
  { timestamps: true, collection: 'bookmarks' }
);

export default mongoose.models.Bookmark || mongoose.model('Bookmark', BookmarkSchema);
