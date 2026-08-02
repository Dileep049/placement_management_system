import mongoose from 'mongoose';

const MaterialSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    subject: {
      type: String,
      trim: true,
    },
    fileUrl: {
      type: String,
      default: '',
    },
    description: {
      type: String,
      default: '',
    },
  },
  { timestamps: true, collection: 'materials' }
);

export default mongoose.models.Material || mongoose.model('Material', MaterialSchema);
