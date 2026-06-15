/**
 * @fileoverview TypeScript type definitions for the Vivek Portfolio application.
 *
 * Naming convention:
 *   - `IFoo`        → base interface (fields for creation / API input)
 *   - `IFooDoc`     → full document interface (includes _id, createdAt, updatedAt)
 *
 * MongoDB ObjectIds are represented as `string` in frontend types.
 */

// ─────────────────────────────────────────────────────────────
// 1. PROJECT
// ─────────────────────────────────────────────────────────────

/** Accent colour theme applied to a project card. */
export type ProjectColor = 'primary' | 'secondary' | 'tertiary' | 'accent' | 'gold' | 'emerald' | 'rose';

/** Base project fields (used for create / update payloads). */
export interface IProject {
  /** Display title, e.g. "CODEX ENVIRONMENT" */
  title: string;
  /** Short tagline shown below the title */
  subtitle: string;
  /** Full project description (supports multi-line) */
  description: string;
  /** Technology tags, now supporting icons */
  tags: { name: string; icon?: string }[];

  /** Theme colour for the project card */
  color: ProjectColor;
  /** GitHub repository URL */
  githubUrl: string;
  /** Live deployment URL (optional) */
  liveUrl?: string;
  /** Cloudinary image URL for the project screenshot */
  imageUrl: string;
  /** Whether the card uses an offset layout */
  offset: boolean;
  /** Sort order for admin-controlled ordering (lower = first) */
  order: number;
  /** Soft-delete / visibility toggle */
  isVisible: boolean;
}

/** Full project document as returned from the database. */
export interface IProjectDoc extends IProject {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

// ─────────────────────────────────────────────────────────────
// 2. CERTIFICATE
// ─────────────────────────────────────────────────────────────

/** Base certificate fields. */
export interface ICertificate {
  /** Certificate title, e.g. "Generative AI: Introduction and Applications" */
  title: string;
  /** Issuing organisation, e.g. "IBM — Coursera" */
  issuer: string;
  /** Display date string, e.g. "September 2024" */
  date: string;
  /** External verification URL (optional) */
  verifyUrl?: string;
  /** Cloudinary image URL of the certificate */
  imageUrl: string;
  /** Accent colour for the card border */
  color: ProjectColor;
  /** Sort order for admin-controlled ordering */
  order: number;
  /** Soft-delete / visibility toggle */
  isVisible: boolean;
}

/** Full certificate document. */
export interface ICertificateDoc extends ICertificate {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

// ─────────────────────────────────────────────────────────────
// 3. TECH STACK
// ─────────────────────────────────────────────────────────────

/** Any category string for the technology topology view. */
export type TechCategory = string;

/** A single technology entry within a stack category. */
export interface ITechItem {
  /** Display name, e.g. "REACT" */
  name: string;
  /** Material icon identifier (optional, for custom icons) */
  icon?: string;
}

/** Base tech-stack category fields. */
export interface ITechStack {
  /** Category label */
  category: TechCategory;
  /** Material Symbols icon name for the category header */
  icon: string;
  /** Accent colour theme applied to the tech stack category card */
  color?: ProjectColor;
  /** Technologies belonging to this category */
  items: ITechItem[];
  /** Sort order for admin-controlled ordering */
  order: number;
  /** Soft-delete / visibility toggle */
  isVisible: boolean;
}

/** Full tech-stack document. */
export interface ITechStackDoc extends ITechStack {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

// ─────────────────────────────────────────────────────────────
// 4. EDUCATION
// ─────────────────────────────────────────────────────────────

/** Base education entry fields. */
export interface IEducation {
  /** Degree title, e.g. "B.Tech Computer Science" */
  degree: string;
  /** Institution name */
  institution: string;
  /** Duration string, e.g. "2021 – 2025" */
  duration: string;
  /** Grade / GPA string, e.g. "8.5 CGPA" */
  grade: string;
  /** Relevant coursework list */
  coursework: string[];
  /** Material Symbols icon name */
  icon: string;
  /** Sort order for admin-controlled ordering */
  order: number;
  /** Soft-delete / visibility toggle */
  isVisible: boolean;
}

/** Full education document. */
export interface IEducationDoc extends IEducation {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

// ─────────────────────────────────────────────────────────────
// 5. EXPERIENCE
// ─────────────────────────────────────────────────────────────

/** Base experience entry fields. */
export interface IExperience {
  /** Job title / role */
  role: string;
  /** Company or organisation name */
  company: string;
  /** Duration string, e.g. "Jan 2024 – Present" */
  duration: string;
  /** Bullet-point accomplishments / responsibilities */
  points: string[];
  /** Technologies used in this role */
  technologies: string[];
  /** Material Symbols icon name */
  icon: string;
  /** Sort order for admin-controlled ordering */
  order: number;
  /** Soft-delete / visibility toggle */
  isVisible: boolean;
  /** Optional URL for the offer letter image/document */
  offerLetterUrl?: string;
}

/** Full experience document. */
export interface IExperienceDoc extends IExperience {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

// ─────────────────────────────────────────────────────────────
// 6. ACHIEVEMENT
// ─────────────────────────────────────────────────────────────

/** Base achievement entry fields. */
export interface IAchievement {
  /** Achievement description text */
  text: string;
  /** Year of the achievement, e.g. "2024" */
  year: string;
  /** Material Symbols icon name */
  icon: string;
  /** Sort order for admin-controlled ordering */
  order: number;
  /** Soft-delete / visibility toggle */
  isVisible: boolean;
  /** Optional URL for the achievement image/proof */
  imageUrl?: string;
}

/** Full achievement document. */
export interface IAchievementDoc extends IAchievement {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

// ─────────────────────────────────────────────────────────────
// 7. SITE CONFIG  (singleton)
// ─────────────────────────────────────────────────────────────

/** Social media / professional link. */
export interface ISocialLink {
  /** Platform name, e.g. "GitHub" */
  platform: string;
  /** Full URL */
  url: string;
  /** Material Symbols icon name */
  icon: string;
}

/** Navigation link for the site header. */
export interface INavLink {
  /** Display label, e.g. "Projects" */
  name: string;
  /** Section anchor id, e.g. "projects" */
  sectionId: string;
}

/** Dev quote shown in the rotating quotes widget. */
export interface IDevQuote {
  /** Quote text */
  text: string;
  /** Attribution / author */
  author: string;
}

/** Owner / personal information. */
export interface IOwnerInfo {
  name: string;
  role: string;
  email: string;
  linkedin: string;
  github: string;
  location: string;
  /** Cloudinary URL of the profile / hero image */
  avatarUrl: string;
  /** Mobile phone number */
  mobile?: string;
  /** Resume URL */
  resumeUrl?: string;
}

/** Base site configuration fields. */
export interface ISiteConfig {
  /** Owner's personal details */
  owner: IOwnerInfo;
  /** Cloudinary URL of the resume PDF */
  resumeUrl: string;
  /**
   * Context text fed to the AI assistant's system prompt.
   * Allows editing AI knowledge without code changes.
   */
  aiResumeContext: string;
  /** Rotating developer quotes */
  devQuotes: IDevQuote[];
  /** Header navigation links */
  navLinks: INavLink[];
  /** Social / professional links shown in the footer */
  socialLinks: ISocialLink[];
  /** Visibility toggle for Experience section */
  showExperience?: boolean;
  /** Visibility toggle for Education section */
  showEducation?: boolean;
  /** Visibility toggle for Achievements section */
  showAchievements?: boolean;
  /** Custom terminal boot lines for the AI Assistant widget */
  terminalBootLines?: string[];
  /** Custom welcome message lines for the AI Assistant widget */
  terminalWelcomeMessage?: string[];
  /** Dynamic subtitle for the Hero section */
  heroSubtitle?: string;
  /** Dynamic mission statement for the Hero whoami terminal */
  whoamiMission?: string;
  /** Dynamic philosophy statement for the Hero whoami terminal */
  whoamiPhilosophy?: string;
  /** Dynamic status statement for the Hero whoami terminal */
  whoamiStatus?: string;
}

/** Full site-config document (singleton — only one doc exists). */
export interface ISiteConfigDoc extends ISiteConfig {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

// ─────────────────────────────────────────────────────────────
// API RESPONSE WRAPPERS
// ─────────────────────────────────────────────────────────────

/** Standard successful API response containing a single item. */
export interface ApiResponse<T> {
  success: true;
  data: T;
}

/** Standard successful API response containing a list of items. */
export interface ApiListResponse<T> {
  success: true;
  data: T[];
  /** Total count (useful for pagination). */
  total: number;
}

/** Standard API error response. */
export interface ApiErrorResponse {
  success: false;
  error: string;
  /** Optional field-level validation errors. */
  details?: Record<string, string[]>;
}

/** Union type representing any API response shape. */
export type ApiResult<T> = ApiResponse<T> | ApiErrorResponse;
export type ApiListResult<T> = ApiListResponse<T> | ApiErrorResponse;

// ─────────────────────────────────────────────────────────────
// UTILITY TYPES
// ─────────────────────────────────────────────────────────────

/**
 * Helper to extract the creation payload from a Doc interface.
 * Strips _id, createdAt, updatedAt — the fields MongoDB manages.
 */
export type CreatePayload<T> = Omit<T, '_id' | 'createdAt' | 'updatedAt'>;

/**
 * Helper for partial update payloads.
 * All fields optional except the ones MongoDB manages (which are excluded).
 */
export type UpdatePayload<T> = Partial<CreatePayload<T>>;

/** Generic pagination params for list endpoints. */
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
