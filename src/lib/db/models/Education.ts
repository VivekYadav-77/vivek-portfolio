import mongoose, { Schema, Document, Model } from 'mongoose';
import type { IEducation } from '@/types';

// ─────────────────────────────────────────────────────────────
// Document interface
// ─────────────────────────────────────────────────────────────
export interface EducationDocument extends Omit<IEducation, '_id'>, Document {
  createdAt: Date;
  updatedAt: Date;
}

// ─────────────────────────────────────────────────────────────
// Schema
// ─────────────────────────────────────────────────────────────
const EducationSchema = new Schema<EducationDocument>(
  {
    degree: {
      type: String,
      required: [true, 'Degree is required'],
      trim: true,
      maxlength: [200, 'Degree cannot exceed 200 characters'],
    },
    institution: {
      type: String,
      required: [true, 'Institution is required'],
      trim: true,
      maxlength: [200, 'Institution cannot exceed 200 characters'],
    },
    duration: {
      type: String,
      required: [true, 'Duration is required'],
      trim: true,
      maxlength: [50, 'Duration cannot exceed 50 characters'],
    },
    grade: {
      type: String,
      required: [true, 'Grade is required'],
      trim: true,
      maxlength: [50, 'Grade cannot exceed 50 characters'],
    },
    coursework: {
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
EducationSchema.index({ isVisible: 1, order: 1 });

// ─────────────────────────────────────────────────────────────
// Model
// ─────────────────────────────────────────────────────────────
const Education: Model<EducationDocument> =
  mongoose.models.Education ||
  mongoose.model<EducationDocument>('Education', EducationSchema);

export default Education;
