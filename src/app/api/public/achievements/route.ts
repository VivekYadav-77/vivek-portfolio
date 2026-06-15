import { list, withDB } from '@/lib/api-helpers';
import Achievement from '@/lib/db/models/Achievement';
import type { NextRequest } from 'next/server';

/**
 * GET /api/public/achievements
 * Returns all visible achievements sorted by order ascending.
 */
export async function GET(request: NextRequest) {
  return withDB(request, async () => {
    const docs = await Achievement.find({ isVisible: true }).sort({ order: 1 }).lean();
    return list(docs, docs.length);
  });
}
