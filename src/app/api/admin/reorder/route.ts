import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db/connection';
import { apiError, withAdminAuth } from '@/lib/api-helpers';
import Project from '@/lib/db/models/Project';
import Certificate from '@/lib/db/models/Certificate';
import TechStack from '@/lib/db/models/TechStack';
import Education from '@/lib/db/models/Education';
import Experience from '@/lib/db/models/Experience';
import Achievement from '@/lib/db/models/Achievement';
import mongoose from 'mongoose';

// Collection name → Model map
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const MODEL_MAP: Record<string, mongoose.Model<any>> = {
  projects: Project,
  certificates: Certificate,
  techstacks: TechStack,
  education: Education,
  experience: Experience,
  achievements: Achievement,
};

/**
 * PATCH /api/admin/reorder
 *
 * Bulk-updates the `order` field of multiple documents.
 * Used by drag-and-drop reordering in the admin panel.
 *
 * Body: {
 *   collection: 'projects' | 'certificates' | 'techstacks' | 'education' | 'experience' | 'achievements',
 *   items: Array<{ id: string; order: number }>
 * }
 */
export async function PATCH(request: NextRequest) {
  return withAdminAuth(request, async () => {
    try {
      let body: { collection?: string; items?: Array<{ id: string; order: number }> };
      try {
        body = await request.json();
      } catch {
        return apiError('Invalid JSON body.', 400);
      }

      const { collection, items } = body;

      if (!collection || typeof collection !== 'string') {
        return apiError('"collection" field is required.', 400);
      }

      const Model = MODEL_MAP[collection.toLowerCase()];
      if (!Model) {
        return apiError(
          `Unknown collection "${collection}". Valid options: ${Object.keys(MODEL_MAP).join(', ')}.`,
          400
        );
      }

      if (!Array.isArray(items) || items.length === 0) {
        return apiError('"items" must be a non-empty array of { id, order } objects.', 400);
      }

      // Execute all order updates in parallel
      const updates = await Promise.all(
        items.map(({ id, order }) =>
          Model.findByIdAndUpdate(
            id,
            { $set: { order } },
            { new: false, runValidators: false }
          )
        )
      );

      const updated = updates.filter(Boolean).length;

      return NextResponse.json({
        success: true,
        data: { updated, total: items.length },
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Reorder failed';
      console.error('[PATCH /api/admin/reorder]', message);
      return apiError(`Reorder failed: ${message}`, 500);
    }
  });
}
