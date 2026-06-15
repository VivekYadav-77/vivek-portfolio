import { ok, apiError, parseBody, withAdminAuth, isValidObjectId } from '@/lib/api-helpers';
import { validateData, techStackSchema } from '@/lib/validations';
import TechStack from '@/lib/db/models/TechStack';
import type { NextRequest } from 'next/server';

type RouteContext = { params: Promise<{ id: string }> };

/**
 * GET /api/admin/techstack/[id]
 * Returns a single tech stack item by ID.
 */
export async function GET(request: NextRequest, { params }: RouteContext) {
  return withAdminAuth(request, async () => {
    const { id } = await params;
    if (!isValidObjectId(id)) return apiError('Invalid ID format.', 400);

    const doc = await TechStack.findById(id).lean();
    if (!doc) return apiError('TechStack item not found.', 404);

    return ok(doc);
  });
}

/**
 * PATCH /api/admin/techstack/[id]
 * Partially updates a tech stack item.
 */
export async function PATCH(request: NextRequest, { params }: RouteContext) {
  return withAdminAuth(request, async () => {
    const { id } = await params;
    if (!isValidObjectId(id)) return apiError('Invalid ID format.', 400);

    const body = await parseBody(request);
    if (body === null) return apiError('Request body is required.', 400);

    const result = validateData(techStackSchema.partial(), body);
    if (!result.success) {
      const fieldErrors = result.errors.reduce<Record<string, string[]>>((acc, issue) => {
        const key = issue.path.join('.') || 'general';
        (acc[key] ??= []).push(issue.message);
        return acc;
      }, {});
      return apiError('Validation failed.', 400, fieldErrors);
    }

    const doc = await TechStack.findByIdAndUpdate(id, result.data, {
      returnDocument: 'after',
      runValidators: true,
    }).lean();
    if (!doc) return apiError('TechStack item not found.', 404);

    return ok(doc);
  });
}

/**
 * DELETE /api/admin/techstack/[id]
 * Deletes a tech stack item.
 */
export async function DELETE(request: NextRequest, { params }: RouteContext) {
  return withAdminAuth(request, async () => {
    const { id } = await params;
    if (!isValidObjectId(id)) return apiError('Invalid ID format.', 400);

    const doc = await TechStack.findByIdAndDelete(id).lean();
    if (!doc) return apiError('TechStack item not found.', 404);

    return ok({ deleted: true });
  });
}
