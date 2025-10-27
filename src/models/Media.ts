import mongoose, { Schema, Document } from 'mongoose';

export interface IMedia extends Document {
  url: string;
  publicId: string;
  createdAt: Date;
  updatedAt: Date;
}

const MediaSchema: Schema = new Schema({
  url: {
    type: String,
    required: [true, 'Media URL is required']
  },
  publicId: {
    type: String,
    required: [true, 'Cloudinary public ID is required']
  }
}, {
  timestamps: true
});

// Index for better query performance
MediaSchema.index({ createdAt: -1 });

export default mongoose.models.Media || mongoose.model<IMedia>('Media', MediaSchema);