import { ok, apiError, parseBody, withAdminAuth, isValidObjectId } from '@/lib/api-helpers';
import { validateData, educationSchema } from '@/lib/validations';
import Education from '@/lib/db/models/Education';
import type { NextRequest } from 'next/server';

type RouteContext = { params: Promise<{ id: string }> };

/**
 * GET /api/admin/education/[id]
 * Returns a single education entry by ID.
 */
export async function GET(request: NextRequest, { params }: RouteContext) {
  return withAdminAuth(request, async () => {
    const { id } = await params;
    if (!isValidObjectId(id)) return apiError('Invalid ID format.', 400);

    const doc = await Education.findById(id).lean();
    if (!doc) return apiError('Education entry not found.', 404);

    return ok(doc);
  });
}

/**
 * PATCH /api/admin/education/[id]
 * Partially updates an education entry.
 */
export async function PATCH(request: NextRequest, { params }: RouteContext) {
  return withAdminAuth(request, async () => {
    const { id } = await params;
    if (!isValidObjectId(id)) return apiError('Invalid ID format.', 400);

    const body = await parseBody(request);
    if (body === null) return apiError('Request body is required.', 400);

    const result = validateData(educationSchema.partial(), body);
    if (!result.success) {
      const fieldErrors = result.errors.reduce<Record<string, string[]>>((acc, issue) => {
        const key = issue.path.join('.') || 'general';
        (acc[key] ??= []).push(issue.message);
        return acc;
      }, {});
      return apiError('Validation failed.', 400, fieldErrors);
    }

    const doc = await Education.findByIdAndUpdate(id, result.data, {
      returnDocument: 'after',
      runValidators: true,
    }).lean();
    if (!doc) return apiError('Education entry not found.', 404);

    return ok(doc);
  });
}

/**
 * DELETE /api/admin/education/[id]
 * Deletes an education entry.
 */
export async function DELETE(request: NextRequest, { params }: RouteContext) {
  return withAdminAuth(request, async () => {
    const { id } = await params;
    if (!isValidObjectId(id)) return apiError('Invalid ID format.', 400);

    const doc = await Education.findByIdAndDelete(id).lean();
    if (!doc) return apiError('Education entry not found.', 404);

    return ok({ deleted: true });
  });
}
