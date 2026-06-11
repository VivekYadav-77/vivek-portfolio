import mongoose, { Schema, Document, Model } from 'mongoose';
import type { IExperience } from '@/types';

// ─────────────────────────────────────────────────────────────
// Document interface
// ─────────────────────────────────────────────────────────────
export interface ExperienceDocument extends Omit<IExperience, '_id'>, Document {
  createdAt: Date;
  updatedAt: Date;
}

// ─────────────────────────────────────────────────────────────
// Schema
// ─────────────────────────────────────────────────────────────
const ExperienceSchema = new Schema<ExperienceDocument>(
  {
    role: {
      type: String,
      required: [true, 'Role is required'],
      trim: true,
      maxlength: [200, 'Role cannot exceed 200 characters'],
    },
    company: {
      type: String,
      required: [true, 'Company is required'],
      trim: true,
      maxlength: [200, 'Company cannot exceed 200 characters'],
    },
    duration: {
      type: String,
      required: [true, 'Duration is required'],
      trim: true,
      maxlength: [50, 'Duration cannot exceed 50 characters'],
    },
    points: {
      type: [String],
      required: [true, 'At least one point is required'],
      validate: {
        validator: (v: string[]) => v.length > 0,
        message: 'Points array must contain at least one item',
      },
    },
    technologies: {
      type: [String],
      default: [],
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
    offerLetterUrl: {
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
ExperienceSchema.index({ isVisible: 1, order: 1 });

// ─────────────────────────────────────────────────────────────
// Model
// ─────────────────────────────────────────────────────────────
delete mongoose.models.Experience;
const Experience: Model<ExperienceDocument> = mongoose.model<ExperienceDocument>('Experience', ExperienceSchema);

export default Experience;
