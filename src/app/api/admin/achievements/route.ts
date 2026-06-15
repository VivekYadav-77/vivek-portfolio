import { list, ok, apiError, parseBody, withAdminAuth } from '@/lib/api-helpers';
import { validateData, achievementSchema } from '@/lib/validations';
import Achievement from '@/lib/db/models/Achievement';
import type { NextRequest } from 'next/server';

/**
 * GET /api/admin/achievements
 * Returns ALL achievements (including hidden) sorted by order ascending.
 */
export async function GET(request: NextRequest) {
  return withAdminAuth(request, async () => {
    const docs = await Achievement.find().sort({ order: 1 }).lean();
    return list(docs, docs.length);
  });
}

/**
 * POST /api/admin/achievements
 * Creates a new achievement. Validates body against achievementSchema.
 */
export async function POST(request: NextRequest) {
  return withAdminAuth(request, async () => {
    const body = await parseBody(request);
    if (body === null) return apiError('Request body is required.', 400);

    const result = validateData(achievementSchema, body);
    if (!result.success) {
      const fieldErrors = result.errors.reduce<Record<string, string[]>>((acc, issue) => {
        const key = issue.path.join('.') || 'general';
        (acc[key] ??= []).push(issue.message);
        return acc;
      }, {});
      return apiError('Validation failed.', 400, fieldErrors);
    }

    const doc = await Achievement.create(result.data);
    return ok(doc, 201);
  });
}

