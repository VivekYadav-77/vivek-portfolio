import mongoose, { Schema, Document, Model } from 'mongoose';
import type { ITechStack, TechCategory } from '@/types';

// ─────────────────────────────────────────────────────────────
// Sub-document schema for individual tech items
// ─────────────────────────────────────────────────────────────
const TechItemSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Technology name is required'],
      trim: true,
      maxlength: [60, 'Name cannot exceed 60 characters'],
    },
    icon: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { _id: false } // sub-documents don't need their own _id
);

// ─────────────────────────────────────────────────────────────
// Document interface
// ─────────────────────────────────────────────────────────────
export interface TechStackDocument extends Omit<ITechStack, '_id'>, Document {
  createdAt: Date;
  updatedAt: Date;
}

// ─────────────────────────────────────────────────────────────
// Schema
// ─────────────────────────────────────────────────────────────

const TechStackSchema = new Schema<TechStackDocument>(
  {
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
      maxlength: [100, 'Category cannot exceed 100 characters'],
    },
    icon: {
      type: String,
      required: [true, 'Category icon is required'],
      trim: true,
      maxlength: [60, 'Icon name cannot exceed 60 characters'],
    },
    color: {
      type: String,
      enum: ['primary', 'secondary', 'tertiary', 'accent', 'gold', 'emerald', 'rose'],
      default: 'primary',
    },
    items: {
      type: [TechItemSchema],
      required: [true, 'At least one technology item is required'],
      validate: {
        validator: (v: unknown[]) => v.length > 0,
        message: 'Items array must contain at least one technology',
      },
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
TechStackSchema.index({ isVisible: 1, order: 1 });

// ─────────────────────────────────────────────────────────────
// Model
// ─────────────────────────────────────────────────────────────
if (process.env.NODE_ENV === 'development' && mongoose.models.TechStack) {
  delete (mongoose.models as any).TechStack;
}

const TechStack: Model<TechStackDocument> =
  mongoose.models.TechStack ||
  mongoose.model<TechStackDocument>('TechStack', TechStackSchema);

export default TechStack;

