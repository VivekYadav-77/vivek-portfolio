import mongoose, { Schema, Document, Model } from 'mongoose';
import type { IProject, ProjectColor } from '@/types';

// ─────────────────────────────────────────────────────────────
// Document interface (extends Mongoose Document + our base type)
// ─────────────────────────────────────────────────────────────
export interface ProjectDocument extends Omit<IProject, '_id'>, Document {
  createdAt: Date;
  updatedAt: Date;
}

// ─────────────────────────────────────────────────────────────
// Schema
// ─────────────────────────────────────────────────────────────
const ProjectSchema = new Schema<ProjectDocument>(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    subtitle: {
      type: String,
      required: [true, 'Project subtitle is required'],
      trim: true,
      maxlength: [200, 'Subtitle cannot exceed 200 characters'],
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    tags: {
      type: [String],
      required: [true, 'At least one tag is required'],
      validate: {
        validator: (v: string[]) => v.length > 0,
        message: 'Tags array must contain at least one tag',
      },
    },
    number: {
      type: String,
      required: [true, 'Project number is required'],
      trim: true,
      maxlength: [10, 'Number cannot exceed 10 characters'],
    },
    color: {
      type: String,
      required: [true, 'Project colour theme is required'],
      enum: {
        values: ['primary', 'secondary', 'tertiary'] as ProjectColor[],
        message: '{VALUE} is not a valid colour theme',
      },
    },
    githubUrl: {
      type: String,
      required: [true, 'GitHub URL is required'],
      trim: true,
    },
    liveUrl: {
      type: String,
      trim: true,
      default: '',
    },
    imageUrl: {
      type: String,
      required: [true, 'Image URL is required'],
      trim: true,
    },
    offset: {
      type: Boolean,
      default: false,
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
ProjectSchema.index({ isVisible: 1, order: 1 });

// ─────────────────────────────────────────────────────────────
// Model (prevent re-compilation in Next.js hot-reload)
// ─────────────────────────────────────────────────────────────
const Project: Model<ProjectDocument> =
  mongoose.models.Project || mongoose.model<ProjectDocument>('Project', ProjectSchema);

export default Project;
