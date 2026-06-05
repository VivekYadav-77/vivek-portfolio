import { list, withDB } from '@/lib/api-helpers';
import TechStack from '@/lib/db/models/TechStack';
import type { NextRequest } from 'next/server';

/**
 * GET /api/public/techstack
 * Returns all visible tech stack items sorted by order ascending.
 */
export async function GET(request: NextRequest) {
  return withDB(request, async () => {
    const docs = await TechStack.find({ isVisible: true }).sort({ order: 1 }).lean();
    return list(docs, docs.length);
  });
}
