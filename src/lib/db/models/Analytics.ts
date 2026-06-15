import mongoose, { Schema, Document } from "mongoose";

export interface AnalyticsDocument extends Document {
  ipHash: string;
  country?: string;
  city?: string;
  browser?: string;
  device?: string;
  path: string;
  visitedAt: Date;
}

const AnalyticsSchema = new Schema<AnalyticsDocument>({
  ipHash: {
    type: String,
    required: true,
    index: true,
  },
  country: {
    type: String,
    default: "Unknown",
  },
  city: {
    type: String,
    default: "Unknown",
  },
  browser: {
    type: String,
    default: "Unknown",
  },
  device: {
    type: String,
    enum: ["mobile", "desktop", "tablet", "Unknown"],
    default: "Unknown",
  },
  path: {
    type: String,
    required: true,
  },
  visitedAt: {
    type: Date,
    default: Date.now,
    index: true,
  },
}, {
  timestamps: false,
});

export default mongoose.models.Analytics || mongoose.model<AnalyticsDocument>("Analytics", AnalyticsSchema);
