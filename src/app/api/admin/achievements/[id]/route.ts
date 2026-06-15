import { ok, apiError, parseBody, withAdminAuth, isValidObjectId } from '@/lib/api-helpers';
import { validateData, achievementSchema } from '@/lib/validations';
import Achievement from '@/lib/db/models/Achievement';
import { deleteAssetByUrl } from '@/lib/cloudinary';
import type { NextRequest } from 'next/server';

type RouteContext = { params: Promise<{ id: string }> };

/**
 * GET /api/admin/achievements/[id]
 * Returns a single achievement by ID.
 */
export async function GET(request: NextRequest, { params }: RouteContext) {
  return withAdminAuth(request, async () => {
    const { id } = await params;
    if (!isValidObjectId(id)) return apiError('Invalid ID format.', 400);

    const doc = await Achievement.findById(id).lean();
    if (!doc) return apiError('Achievement not found.', 404);

    return ok(doc);
  });
}

/**
 * PATCH /api/admin/achievements/[id]
 * Partially updates an achievement.
 */
export async function PATCH(request: NextRequest, { params }: RouteContext) {
  return withAdminAuth(request, async () => {
    const { id } = await params;
    if (!isValidObjectId(id)) return apiError('Invalid ID format.', 400);

    const body = await parseBody(request);
    if (body === null) return apiError('Request body is required.', 400);

    const result = validateData(achievementSchema.partial(), body);
    if (!result.success) {
      const fieldErrors = result.errors.reduce<Record<string, string[]>>((acc, issue) => {
        const key = issue.path.join('.') || 'general';
        (acc[key] ??= []).push(issue.message);
        return acc;
      }, {});
      return apiError('Validation failed.', 400, fieldErrors);
    }

    const existingAch = await Achievement.findById(id).lean();
    if (!existingAch) return apiError('Achievement not found.', 404);

    const oldImageUrl = existingAch.imageUrl;
    const newImageUrl = result.data.imageUrl;

    const doc = await Achievement.findByIdAndUpdate(id, result.data, {
      returnDocument: 'after',
      runValidators: true,
    }).lean();
    if (!doc) return apiError('Achievement not found.', 404);

    if (newImageUrl !== undefined && oldImageUrl && oldImageUrl !== newImageUrl) {
      await deleteAssetByUrl(oldImageUrl).catch(err => console.error("Failed to delete old achievement image", err));
    }

    return ok(doc);
  });
}

/**
 * DELETE /api/admin/achievements/[id]
 * Deletes an achievement.
 */
export async function DELETE(request: NextRequest, { params }: RouteContext) {
  return withAdminAuth(request, async () => {
    const { id } = await params;
    if (!isValidObjectId(id)) return apiError('Invalid ID format.', 400);

    const doc = await Achievement.findByIdAndDelete(id).lean();
    if (!doc) return apiError('Achievement not found.', 404);

    if (doc.imageUrl) {
      await deleteAssetByUrl(doc.imageUrl).catch(err => console.error("Failed to delete achievement image on document wipe", err));
    }

    return ok({ deleted: true });
  });
}
