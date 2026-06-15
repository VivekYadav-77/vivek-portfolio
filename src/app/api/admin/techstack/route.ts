import { list, ok, apiError, parseBody, withAdminAuth } from '@/lib/api-helpers';
import { validateData, techStackSchema } from '@/lib/validations';
import TechStack from '@/lib/db/models/TechStack';
import type { NextRequest } from 'next/server';

/**
 * GET /api/admin/techstack
 * Returns ALL tech stack items (including hidden) sorted by order ascending.
 */
export async function GET(request: NextRequest) {
  return withAdminAuth(request, async () => {
    const docs = await TechStack.find().sort({ order: 1 }).lean();
    return list(docs, docs.length);
  });
}

/**
 * POST /api/admin/techstack
 * Creates a new tech stack item. Validates body against techStackSchema.
 */
export async function POST(request: NextRequest) {
  return withAdminAuth(request, async () => {
    const body = await parseBody(request);
    if (body === null) return apiError('Request body is required.', 400);

    const result = validateData(techStackSchema, body);
    if (!result.success) {
      const fieldErrors = result.errors.reduce<Record<string, string[]>>((acc, issue) => {
        const key = issue.path.join('.') || 'general';
        (acc[key] ??= []).push(issue.message);
        return acc;
      }, {});
      return apiError('Validation failed.', 400, fieldErrors);
    }

    const doc = await TechStack.create(result.data);
    return ok(doc, 201);
  });
}

