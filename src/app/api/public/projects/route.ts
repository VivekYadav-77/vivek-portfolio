/**
 * @fileoverview Public API route for listing visible projects.
 * GET /api/public/projects
 */

import { list, withDB } from '@/lib/api-helpers';
import Project from '@/lib/db/models/Project';
import type { NextRequest } from 'next/server';

/**
 * GET /api/public/projects
 * Returns all projects where `isVisible` is true, sorted by `order` ascending.
 * No authentication required.
 */
export async function GET(request: NextRequest) {
  return withDB(request, async () => {
    const docs = await Project.find({ isVisible: true })
      .sort({ order: 1 })
      .lean();

    return list(docs, docs.length);
  });
}
