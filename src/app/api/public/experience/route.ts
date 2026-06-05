import { list, withDB } from '@/lib/api-helpers';
import Experience from '@/lib/db/models/Experience';
import type { NextRequest } from 'next/server';

/**
 * GET /api/public/experience
 * Returns all visible experience entries sorted by order ascending.
 */
export async function GET(request: NextRequest) {
  return withDB(request, async () => {
    const docs = await Experience.find({ isVisible: true }).sort({ order: 1 }).lean();
    return list(docs, docs.length);
  });
}
