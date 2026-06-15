/**
 * @fileoverview Admin API routes for managing projects.
 * GET  /api/admin/projects  — List all projects (including hidden).
 * POST /api/admin/projects  — Create a new project.
 */

import { ok, list, apiError, parseBody, withAdminAuth } from '@/lib/api-helpers';
import { validateData, projectSchema } from '@/lib/validations';
import Project from '@/lib/db/models/Project';
import type { NextRequest } from 'next/server';

/**
 * GET /api/admin/projects
 * Returns all projects (visible and hidden), sorted by `order` ascending.
 */
export async function GET(request: NextRequest) {
  return withAdminAuth(request, async () => {
    const docs = await Project.find().sort({ order: 1 }).lean();

    return list(docs, docs.length);
  });
}

/**
 * POST /api/admin/projects
 * Creates a new project document after validating the request body.
 *
 * @returns 201 with the created project, or 400 with validation field errors.
 */
export async function POST(request: NextRequest) {
  return withAdminAuth(request, async () => {
    const body = await parseBody(request);

    if (body === null) {
      return apiError('Request body is missing or malformed.', 400);
    }

    const result = validateData(projectSchema, body);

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

    // --- Order Logic ---
    const totalCount = await Project.countDocuments();
    let newOrder = result.data.order;
    
    // Clamp newOrder or default to top
    if (typeof newOrder !== 'number') {
      newOrder = 0;
    } else {
      newOrder = Math.max(0, Math.min(newOrder, totalCount));
    }
    result.data.order = newOrder;

    // Push down existing items if inserting in the middle
    if (newOrder <= totalCount) {
      await Project.updateMany(
        { order: { $gte: newOrder } },
        { $inc: { order: 1 } }
      );
    }

    const doc = await Project.create(result.data);

    return ok(doc, 201);
  });
}

