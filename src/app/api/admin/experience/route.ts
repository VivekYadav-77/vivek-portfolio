import { list, ok, apiError, parseBody, withAdminAuth } from '@/lib/api-helpers';
import { validateData, experienceSchema } from '@/lib/validations';
import Experience from '@/lib/db/models/Experience';
import type { NextRequest } from 'next/server';

/**
 * GET /api/admin/experience
 * Returns ALL experience entries (including hidden) sorted by order ascending.
 */
export async function GET(request: NextRequest) {
  return withAdminAuth(request, async () => {
    const docs = await Experience.find().sort({ order: 1 }).lean();
    return list(docs, docs.length);
  });
}

/**
 * POST /api/admin/experience
 * Creates a new experience entry. Validates body against experienceSchema.
 */
export async function POST(request: NextRequest) {
  return withAdminAuth(request, async () => {
    const body = await parseBody(request);
    if (body === null) return apiError('Request body is required.', 400);

    const result = validateData(experienceSchema, body);
    if (!result.success) {
      const fieldErrors = result.errors.reduce<Record<string, string[]>>((acc, issue) => {
        const key = issue.path.join('.') || 'general';
        (acc[key] ??= []).push(issue.message);
        return acc;
      }, {});
      return apiError('Validation failed.', 400, fieldErrors);
    }

    const doc = await Experience.create(result.data);
    return ok(doc, 201);
  });
}

