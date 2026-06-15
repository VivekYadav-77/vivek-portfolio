/**
 * @fileoverview Admin API routes for a single project by ID.
 * GET    /api/admin/projects/[id]  — Fetch a single project.
 * PATCH  /api/admin/projects/[id]  — Partially update a project.
 * DELETE /api/admin/projects/[id]  — Delete a project.
 */

import { ok, apiError, parseBody, withAdminAuth, isValidObjectId } from '@/lib/api-helpers';
import { validateData, projectSchema } from '@/lib/validations';
import Project from '@/lib/db/models/Project';
import { deleteAssetByUrl } from '@/lib/cloudinary';
import type { NextRequest } from 'next/server';

type RouteContext = { params: Promise<{ id: string }> };

/**
 * GET /api/admin/projects/[id]
 * Returns a single project by its MongoDB ObjectId.
 *
 * @returns 200 with the project document, 400 for invalid ID, or 404 if not found.
 */
export async function GET(request: NextRequest, { params }: RouteContext) {
  return withAdminAuth(request, async () => {
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return apiError('Invalid ID.', 400);
    }

    const doc = await Project.findById(id).lean();

    if (!doc) {
      return apiError('Project not found.', 404);
    }

    return ok(doc);
  });
}

/**
 * PATCH /api/admin/projects/[id]
 * Partially updates a project using the partial project schema.
 *
 * @returns 200 with the updated document, 400 for invalid ID/body, or 404 if not found.
 */
export async function PATCH(request: NextRequest, { params }: RouteContext) {
  return withAdminAuth(request, async () => {
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return apiError('Invalid ID.', 400);
    }

    const body = await parseBody(request);

    if (body === null) {
      return apiError('Request body is missing or malformed.', 400);
    }

    const result = validateData(projectSchema.partial(), body);

    if (!result.success) {
      const fieldErrors = result.errors.reduce<Record<string, string[]>>(
        (acc, issue) => {
          const key = issue.path.join('.') || 'general';
          (acc[key] ??= []).push(issue.message);
          return acc;
        },
        {}
      );
      return apiError('Validation failed.', 400, fieldErrors);
    }

    // Get the existing project to check old order
    const existingProject = await Project.findById(id);
    if (!existingProject) {
      return apiError('Project not found.', 404);
    }

    // --- Order Logic ---
    if (typeof result.data.order === 'number' && result.data.order !== existingProject.order) {
      const totalCount = await Project.countDocuments();
      const oldOrder = existingProject.order;
      // Clamp new order between 0 and totalCount - 1
      const maxAllowed = Math.max(0, totalCount - 1);
      const newOrder = Math.max(0, Math.min(result.data.order, maxAllowed));
      result.data.order = newOrder;

      if (newOrder < oldOrder) {
        // Moving to a higher position (e.g., 4 -> 2). Shift items down.
        await Project.updateMany(
          { order: { $gte: newOrder, $lt: oldOrder } },
          { $inc: { order: 1 } }
        );
      } else if (newOrder > oldOrder) {
        // Moving to a lower position (e.g., 2 -> 4). Shift items up.
        await Project.updateMany(
          { order: { $gt: oldOrder, $lte: newOrder } },
          { $inc: { order: -1 } }
        );
      }
    }

    const oldImageUrl = existingProject.imageUrl;
    const newImageUrl = result.data.imageUrl;

    const doc = await Project.findByIdAndUpdate(
      id,
      result.data,
      { returnDocument: 'after', runValidators: true }
    ).lean();

    if (!doc) {
      return apiError('Project not found.', 404);
    }

    // Clean up old image from Cloudinary if it was replaced or removed
    if (newImageUrl !== undefined && oldImageUrl && oldImageUrl !== newImageUrl) {
      await deleteAssetByUrl(oldImageUrl).catch(err => console.error("Failed to delete old project image", err));
    }

    return ok(doc);
  });
}

/**
 * DELETE /api/admin/projects/[id]
 * Deletes a project by its MongoDB ObjectId.
 *
 * @returns 200 with `{ deleted: true }`, 400 for invalid ID, or 404 if not found.
 */
export async function DELETE(request: NextRequest, { params }: RouteContext) {
  return withAdminAuth(request, async () => {
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return apiError('Invalid ID.', 400);
    }

    const doc = await Project.findByIdAndDelete(id).lean();

    if (!doc) {
      return apiError('Project not found.', 404);
    }

    if (doc.imageUrl) {
      await deleteAssetByUrl(doc.imageUrl).catch(err => console.error("Failed to delete project image on document wipe", err));
    }

    // --- Order Logic ---
    // Shift subsequent items back to fill the gap
    await Project.updateMany(
      { order: { $gt: doc.order } },
      { $inc: { order: -1 } }
    );

    return ok({ deleted: true });
  });
}
