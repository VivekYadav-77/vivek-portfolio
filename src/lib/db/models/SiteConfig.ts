import mongoose, { Schema, Document, Model } from 'mongoose';
import type { ISiteConfig } from '@/types';

// ─────────────────────────────────────────────────────────────
// Sub-document schemas
// ─────────────────────────────────────────────────────────────

const OwnerInfoSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Owner name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    role: {
      type: String,
      required: [true, 'Owner role is required'],
      trim: true,
      maxlength: [150, 'Role cannot exceed 150 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    linkedin: {
      type: String,
      required: [true, 'LinkedIn URL is required'],
      trim: true,
    },
    github: {
      type: String,
      required: [true, 'GitHub URL is required'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
      maxlength: [150, 'Location cannot exceed 150 characters'],
    },
    avatarUrl: {
      type: String,
      trim: true,
      default: '',
    },
    mobile: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { _id: false }
);

const DevQuoteSchema = new Schema(
  {
    text: {
      type: String,
      required: [true, 'Quote text is required'],
      trim: true,
      maxlength: [500, 'Quote text cannot exceed 500 characters'],
    },
    author: {
      type: String,
      required: [true, 'Quote author is required'],
      trim: true,
      maxlength: [100, 'Author cannot exceed 100 characters'],
    },
  },
  { _id: false }
);

const NavLinkSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Navigation link name is required'],
      trim: true,
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    sectionId: {
      type: String,
      required: [true, 'Section ID is required'],
      trim: true,
      maxlength: [50, 'Section ID cannot exceed 50 characters'],
    },
  },
  { _id: false }
);

const SocialLinkSchema = new Schema(
  {
    platform: {
      type: String,
      required: [true, 'Platform name is required'],
      trim: true,
      maxlength: [50, 'Platform cannot exceed 50 characters'],
    },
    url: {
      type: String,
      required: [true, 'URL is required'],
      trim: true,
    },
    icon: {
      type: String,
      required: [true, 'Icon is required'],
      trim: true,
      maxlength: [60, 'Icon name cannot exceed 60 characters'],
    },
  },
  { _id: false }
);

// ─────────────────────────────────────────────────────────────
// Document interface
// ─────────────────────────────────────────────────────────────
export interface SiteConfigDocument extends Omit<ISiteConfig, '_id'>, Document {
  createdAt: Date;
  updatedAt: Date;
}

// ─────────────────────────────────────────────────────────────
// Schema
// ─────────────────────────────────────────────────────────────
const SiteConfigSchema = new Schema<SiteConfigDocument>(
  {
    owner: {
      type: OwnerInfoSchema,
      required: [true, 'Owner information is required'],
    },
    resumeUrl: {
      type: String,
      default: '',
      trim: true,
    },
    aiResumeContext: {
      type: String,
      required: [true, 'AI resume context is required'],
      trim: true,
      maxlength: [10000, 'AI context cannot exceed 10 000 characters'],
    },
    devQuotes: {
      type: [DevQuoteSchema],
      default: [],
      validate: {
        validator: (v: unknown[]) => v.length > 0,
        message: 'At least one dev quote is required',
      },
    },
    navLinks: {
      type: [NavLinkSchema],
      default: [],
      validate: {
        validator: (v: unknown[]) => v.length > 0,
        message: 'At least one navigation link is required',
      },
    },
    socialLinks: {
      type: [SocialLinkSchema],
      default: [],
    },
    showExperience: {
      type: Boolean,
      default: true,
    },
    showEducation: {
      type: Boolean,
      default: true,
    },
    showAchievements: {
      type: Boolean,
      default: true,
    },
    terminalBootLines: {
      type: [String],
      default: [],
    },
    terminalWelcomeMessage: {
      type: [String],
      default: [],
    },
    heroSubtitle: {
      type: String,
      default: "Full-Stack Software Engineer building high-performance React applications and robust Node.js microservices.",
    },
    whoamiMission: {
      type: String,
      default: "Crafting scalable, high-performance web applications that solve complex problems.",
    },
    whoamiPhilosophy: {
      type: String,
      default: "Code should be clean, architectures robust, and user experiences seamless.",
    },
    whoamiStatus: {
      type: String,
      default: "Open to creating the next big thing.",
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// ─────────────────────────────────────────────────────────────
// Singleton enforcement
// Ensures only one SiteConfig document can exist in the
// collection. The pre-save hook rejects new documents when one
// already exists (unless it's an update to the existing one).
// ─────────────────────────────────────────────────────────────
SiteConfigSchema.pre('save', async function () {
  if (this.isNew) {
    const existingCount = await mongoose.models.SiteConfig.countDocuments();
    if (existingCount > 0) {
      throw new Error('SiteConfig is a singleton — only one document is allowed. Use findOneAndUpdate instead.');
    }
  }
});

// ─────────────────────────────────────────────────────────────
// Model
// ─────────────────────────────────────────────────────────────
delete mongoose.models.SiteConfig;
const SiteConfig: Model<SiteConfigDocument> = mongoose.model<SiteConfigDocument>('SiteConfig', SiteConfigSchema);

export default SiteConfig;
