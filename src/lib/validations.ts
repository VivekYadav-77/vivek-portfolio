import { z } from 'zod';

// ── Reusable field schemas ───────────────────────────────────────────────

/** Non-empty trimmed string. */
const requiredString = z.string().trim().min(1, 'This field is required');

/** Optional trimmed string (empty → undefined). */
const optionalString = z
  .string()
  .trim()
  .optional()
  .transform((v) => (v === '' ? undefined : v));

/** URL string with basic validation. */
const urlString = z.string().trim().url('Must be a valid URL');

/** Optional URL string. */
const optionalUrl = z
  .string()
  .trim()
  .url('Must be a valid URL')
  .optional()
  .or(z.literal(''))
  .transform((v) => (v === '' ? undefined : v));

/** Date that accepts both Date objects and ISO strings. */
const coercedDate = z.coerce.date();

/** Positive integer for ordering / sorting. */
const sortOrder = z.number().int().min(0).default(0);

// ── Project Schema ───────────────────────────────────────────────────────

export const projectSchema = z.object({
  title: requiredString.max(120, 'Title must be 120 characters or fewer'),
  subtitle: requiredString.max(200, 'Subtitle must be 200 characters or fewer'),
  description: requiredString.max(
    2000,
    'Description must be 2000 characters or fewer'
  ),
  tags: z
    .array(
      z.object({
        name: z.string().trim().min(1, 'Tag name is required'),
        icon: z.string().optional(),
      })
    )
    .min(1, 'At least one tag is required')
    .max(15, 'Maximum 15 tags allowed'),
  color: z.enum(['primary', 'secondary', 'tertiary', 'accent', 'gold', 'emerald', 'rose'], {
    message: 'Invalid colour theme. Must be one of the allowed themes',
  }),
  githubUrl: urlString,
  liveUrl: optionalUrl,
  imageUrl: z.string().trim().url('Must be a valid URL').or(z.literal('')),
  offset: z.boolean().default(false),
  order: sortOrder,
  isVisible: z.boolean().default(true),
});

export type ProjectInput = z.infer<typeof projectSchema>;

// ── Certificate Schema ───────────────────────────────────────────────────

export const certificateSchema = z.object({
  title: requiredString.max(200, 'Title must be 200 characters or fewer'),
  issuer: requiredString.max(150, 'Issuer must be 150 characters or fewer'),
  date: requiredString.max(50, 'Date must be 50 characters or fewer'),
  verifyUrl: optionalUrl,
  imageUrl: z.string().trim().url('Must be a valid URL').or(z.literal('')),
  color: z.enum(['primary', 'secondary', 'tertiary', 'accent', 'gold', 'emerald', 'rose']).default('primary'),
  order: sortOrder,
  isVisible: z.boolean().default(true),
});

export type CertificateInput = z.infer<typeof certificateSchema>;

// ── Tech Stack Schema ────────────────────────────────────────────────────

const techItemSchema = z.object({
  name: requiredString.max(60, 'Technology name must be 60 characters or fewer'),
  icon: optionalString,
});

export const techStackSchema = z.object({
  category: requiredString.max(100, 'Category must be 100 characters or fewer'),
  icon: requiredString.max(60, 'Icon must be 60 characters or fewer'),
  color: z.enum(['primary', 'secondary', 'tertiary', 'accent', 'gold', 'emerald', 'rose']).default('primary'),
  items: z.array(techItemSchema).min(1, 'At least one technology item is required'),
  order: sortOrder,
  isVisible: z.boolean().default(true),
});

export type TechStackInput = z.infer<typeof techStackSchema>;

// ── Education Schema ─────────────────────────────────────────────────────

export const educationSchema = z.object({
  degree: requiredString.max(200, 'Degree must be 200 characters or fewer'),
  institution: requiredString.max(200, 'Institution must be 200 characters or fewer'),
  duration: requiredString.max(50, 'Duration must be 50 characters or fewer'),
  grade: requiredString.max(50, 'Grade must be 50 characters or fewer'),
  coursework: z.array(z.string().trim().min(1)).default([]),
  icon: requiredString.max(60, 'Icon must be 60 characters or fewer'),
  order: sortOrder,
  isVisible: z.boolean().default(true),
});

export type EducationInput = z.infer<typeof educationSchema>;

// ── Experience Schema ────────────────────────────────────────────────────

export const experienceSchema = z.object({
  role: requiredString.max(200, 'Role must be 200 characters or fewer'),
  company: requiredString.max(200, 'Company must be 200 characters or fewer'),
  duration: requiredString.max(50, 'Duration must be 50 characters or fewer'),
  points: z.array(z.string().trim().min(1)).min(1, 'At least one point is required'),
  technologies: z.array(z.string().trim().min(1)).default([]),
  icon: requiredString.max(60, 'Icon must be 60 characters or fewer'),
  order: sortOrder,
  isVisible: z.boolean().default(true),
  offerLetterUrl: z.string().trim().url('Must be a valid URL').or(z.literal('')).optional(),
});

export type ExperienceInput = z.infer<typeof experienceSchema>;

// ── Achievement Schema ───────────────────────────────────────────────────

export const achievementSchema = z.object({
  text: requiredString.max(500, 'Text must be 500 characters or fewer'),
  year: requiredString.max(10, 'Year must be 10 characters or fewer'),
  icon: requiredString.max(60, 'Icon name must be 60 characters or fewer'),
  order: sortOrder,
  isVisible: z.boolean().default(true),
  imageUrl: z.string().trim().url('Must be a valid URL').or(z.literal('')).optional(),
});

export type AchievementInput = z.infer<typeof achievementSchema>;

// ── Site Config Schema ───────────────────────────────────────────────────

export const siteConfigSchema = z.object({
  name: requiredString.max(100, 'Name must be 100 characters or fewer'),
  title: requiredString.max(
    200,
    'Title must be 200 characters or fewer'
  ),
  bio: requiredString.max(2000, 'Bio must be 2000 characters or fewer'),
  email: z.string().trim().email('Must be a valid email address'),
  avatar: optionalUrl,
  avatarPublicId: optionalString,
  resumeUrl: optionalUrl,
  resumePublicId: optionalString,
  socialLinks: z
    .object({
      github: optionalUrl,
      linkedin: optionalUrl,
      twitter: optionalUrl,
      website: optionalUrl,
    })
    .optional(),
  seoDescription: optionalString,
  seoKeywords: z.array(z.string().trim().min(1)).default([]),
});

export type SiteConfigInput = z.infer<typeof siteConfigSchema>;

// ── Login Schema ─────────────────────────────────────────────────────────

export const loginSchema = z.object({
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password must be 128 characters or fewer'),
});

export type LoginInput = z.infer<typeof loginSchema>;

// ── Helper ───────────────────────────────────────────────────────────────

/**
 * Validates data against a Zod schema and returns a discriminated result.
 *
 * @param schema - The Zod schema to validate against.
 * @param data   - The raw data to validate.
 * @returns `{ success: true, data }` or `{ success: false, errors }`.
 *
 * @example
 * ```ts
 * const result = validateData(projectSchema, req.body);
 * if (!result.success) {
 *   return Response.json({ errors: result.errors }, { status: 400 });
 * }
 * const project = result.data; // fully typed ProjectInput
 * ```
 */
export function validateData<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { success: true; data: T } | { success: false; errors: z.ZodIssue[] } {
  const result = schema.safeParse(data);

  if (result.success) {
    return { success: true, data: result.data };
  }

  return { success: false, errors: result.error.issues };
}
