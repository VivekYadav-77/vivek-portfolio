import mongoose, { Schema, Document, Model } from 'mongoose';
import type { ICertificate, ProjectColor } from '@/types';

// ─────────────────────────────────────────────────────────────
// Document interface
// ─────────────────────────────────────────────────────────────
export interface CertificateDocument extends Omit<ICertificate, '_id'>, Document {
  createdAt: Date;
  updatedAt: Date;
}

// ─────────────────────────────────────────────────────────────
// Schema
// ─────────────────────────────────────────────────────────────
const CertificateSchema = new Schema<CertificateDocument>(
  {
    title: {
      type: String,
      required: [true, 'Certificate title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    issuer: {
      type: String,
      required: [true, 'Issuer is required'],
      trim: true,
      maxlength: [150, 'Issuer cannot exceed 150 characters'],
    },
    date: {
      type: String,
      required: [true, 'Date is required'],
      trim: true,
      maxlength: [50, 'Date string cannot exceed 50 characters'],
    },
    verifyUrl: {
      type: String,
      trim: true,
      default: '',
    },
    imageUrl: {
      type: String,
      required: [true, 'Certificate image URL is required'],
      trim: true,
    },
    color: {
      type: String,
      required: [true, 'Accent colour is required'],
      enum: {
        values: ['primary', 'secondary', 'tertiary', 'accent', 'gold', 'emerald', 'rose'] as ProjectColor[],
        message: '{VALUE} is not a valid colour theme',
      },
      default: 'primary',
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
CertificateSchema.index({ isVisible: 1, order: 1 });

// ─────────────────────────────────────────────────────────────
// Model
// ─────────────────────────────────────────────────────────────
delete mongoose.models.Certificate;
const Certificate: Model<CertificateDocument> =
  mongoose.model<CertificateDocument>('Certificate', CertificateSchema);

export default Certificate;
