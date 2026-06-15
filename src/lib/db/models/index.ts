/**
 * @fileoverview Barrel export for all Mongoose models.
 *
 * Import from this file to get typed model access:
 * ```ts
 * import { Project, Certificate, SiteConfig } from '@/lib/db/models';
 * ```
 */

export { default as Project } from './Project';
export { default as Certificate } from './Certificate';
export { default as TechStack } from './TechStack';
export { default as Education } from './Education';
export { default as Experience } from './Experience';
export { default as Achievement } from './Achievement';
export { default as SiteConfig } from './SiteConfig';
export { default as Analytics } from './Analytics';

// Re-export document interfaces for convenience
export type { ProjectDocument } from './Project';
export type { CertificateDocument } from './Certificate';
export type { TechStackDocument } from './TechStack';
export type { EducationDocument } from './Education';
export type { ExperienceDocument } from './Experience';
export type { AchievementDocument } from './Achievement';
export type { SiteConfigDocument } from './SiteConfig';
export type { AnalyticsDocument } from './Analytics';
