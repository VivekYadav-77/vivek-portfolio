import { list, ok, apiError, parseBody, withAdminAuth } from '@/lib/api-helpers';
import { validateData, educationSchema } from '@/lib/validations';
import Education from '@/lib/db/models/Education';
import type { NextRequest } from 'next/server';

/**
 * GET /api/admin/education
 * Returns ALL education entries (including hidden) sorted by order ascending.
 */
export async function GET(request: NextRequest) {
  return withAdminAuth(request, async () => {
    const docs = await Education.find().sort({ order: 1 }).lean();
    return list(docs, docs.length);
  });
}

/**
 * POST /api/admin/education
 * Creates a new education entry. Validates body against educationSchema.
 */
export async function POST(request: NextRequest) {
  return withAdminAuth(request, async () => {
    const body = await parseBody(request);
    if (body === null) return apiError('Request body is required.', 400);

    const result = validateData(educationSchema, body);
    if (!result.success) {
      const fieldErrors = result.errors.reduce<Record<string, string[]>>((acc, issue) => {
        const key = issue.path.join('.') || 'general';
        (acc[key] ??= []).push(issue.message);
        return acc;
      }, {});
      return apiError('Validation failed.', 400, fieldErrors);
    }

    const doc = await Education.create(result.data);
    return ok(doc, 201);
  });
}

