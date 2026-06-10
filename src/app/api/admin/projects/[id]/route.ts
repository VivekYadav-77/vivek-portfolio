/**
 * @fileoverview Admin API routes for a single project by ID.
 * GET    /api/admin/projects/[id]  — Fetch a single project.
 * PATCH  /api/admin/projects/[id]  — Partially update a project.
 * DELETE /api/admin/projects/[id]  — Delete a project.
 */

import { ok, apiError, parseBody, withDB, isValidObjectId } from '@/lib/api-helpers';
import { validateData, projectSchema } from '@/lib/validations';
import Project from '@/lib/db/models/Project';
import type { NextRequest } from 'next/server';

type RouteContext = { params: Promise<{ id: string }> };

/**
 * GET /api/admin/projects/[id]
 * Returns a single project by its MongoDB ObjectId.
 *
 * @returns 200 with the project document, 400 for invalid ID, or 404 if not found.
 */
export async function GET(request: NextRequest, { params }: RouteContext) {
  return withDB(request, async () => {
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
  return withDB(request, async () => {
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

    const doc = await Project.findByIdAndUpdate(
      id,
      result.data,
      { returnDocument: 'after', runValidators: true }
    ).lean();

    if (!doc) {
      return apiError('Project not found.', 404);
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
  return withDB(request, async () => {
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return apiError('Invalid ID.', 400);
    }

    const doc = await Project.findByIdAndDelete(id).lean();

    if (!doc) {
      return apiError('Project not found.', 404);
    }

    return ok({ deleted: true });
  });
}
