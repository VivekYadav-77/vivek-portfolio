import { list, withDB } from '@/lib/api-helpers';
import Education from '@/lib/db/models/Education';
import type { NextRequest } from 'next/server';

/**
 * GET /api/public/education
 * Returns all visible education entries sorted by order ascending.
 */
export async function GET(request: NextRequest) {
  return withDB(request, async () => {
    const docs = await Education.find({ isVisible: true }).sort({ order: 1 }).lean();
    return list(docs, docs.length);
  });
}
