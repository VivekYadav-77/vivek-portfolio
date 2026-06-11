import mongoose, { Schema, Document, Model } from 'mongoose';
import type { IAchievement } from '@/types';

// ─────────────────────────────────────────────────────────────
// Document interface
// ─────────────────────────────────────────────────────────────
export interface AchievementDocument extends Omit<IAchievement, '_id'>, Document {
  createdAt: Date;
  updatedAt: Date;
}

// ─────────────────────────────────────────────────────────────
// Schema
// ─────────────────────────────────────────────────────────────
const AchievementSchema = new Schema<AchievementDocument>(
  {
    text: {
      type: String,
      required: [true, 'Achievement text is required'],
      trim: true,
      maxlength: [500, 'Text cannot exceed 500 characters'],
    },
    year: {
      type: String,
      required: [true, 'Year is required'],
      trim: true,
      maxlength: [10, 'Year cannot exceed 10 characters'],
    },
    icon: {
      type: String,
      required: [true, 'Icon is required'],
      trim: true,
      maxlength: [60, 'Icon name cannot exceed 60 characters'],
    },
    order: {
      type: Number,
      default: 0,
      index: true,
    },
    isVisible: {
      type: Boolean,
      default: true,
      index: true,
    },
    imageUrl: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// ─────────────────────────────────────────────────────────────
// Indexes
// ─────────────────────────────────────────────────────────────
AchievementSchema.index({ isVisible: 1, order: 1 });

// ─────────────────────────────────────────────────────────────
// Model
// ─────────────────────────────────────────────────────────────
delete mongoose.models.Achievement;
const Achievement: Model<AchievementDocument> = mongoose.model<AchievementDocument>('Achievement', AchievementSchema);

export default Achievement;
