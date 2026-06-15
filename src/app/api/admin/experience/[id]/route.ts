import { ok, apiError, parseBody, withAdminAuth, isValidObjectId } from '@/lib/api-helpers';
import { validateData, experienceSchema } from '@/lib/validations';
import Experience from '@/lib/db/models/Experience';
import { deleteAssetByUrl } from '@/lib/cloudinary';
import type { NextRequest } from 'next/server';

type RouteContext = { params: Promise<{ id: string }> };

/**
 * GET /api/admin/experience/[id]
 * Returns a single experience entry by ID.
 */
export async function GET(request: NextRequest, { params }: RouteContext) {
  return withAdminAuth(request, async () => {
    const { id } = await params;
    if (!isValidObjectId(id)) return apiError('Invalid ID format.', 400);

    const doc = await Experience.findById(id).lean();
    if (!doc) return apiError('Experience entry not found.', 404);

    return ok(doc);
  });
}

/**
 * PATCH /api/admin/experience/[id]
 * Partially updates an experience entry.
 */
export async function PATCH(request: NextRequest, { params }: RouteContext) {
  return withAdminAuth(request, async () => {
    const { id } = await params;
    if (!isValidObjectId(id)) return apiError('Invalid ID format.', 400);

    const body = await parseBody(request);
    if (body === null) return apiError('Request body is required.', 400);

    const result = validateData(experienceSchema.partial(), body);
    if (!result.success) {
      const fieldErrors = result.errors.reduce<Record<string, string[]>>((acc, issue) => {
        const key = issue.path.join('.') || 'general';
        (acc[key] ??= []).push(issue.message);
        return acc;
      }, {});
      return apiError('Validation failed.', 400, fieldErrors);
    }

    const existingExp = await Experience.findById(id).lean();
    if (!existingExp) return apiError('Experience entry not found.', 404);

    const oldOfferUrl = existingExp.offerLetterUrl;
    const newOfferUrl = result.data.offerLetterUrl;

    const doc = await Experience.findByIdAndUpdate(id, result.data, {
      returnDocument: 'after',
      runValidators: true,
    }).lean();
    if (!doc) return apiError('Experience entry not found.', 404);

    if (newOfferUrl !== undefined && oldOfferUrl && oldOfferUrl !== newOfferUrl) {
      await deleteAssetByUrl(oldOfferUrl).catch(err => console.error("Failed to delete old experience offer letter", err));
    }

    return ok(doc);
  });
}

/**
 * DELETE /api/admin/experience/[id]
 * Deletes an experience entry.
 */
export async function DELETE(request: NextRequest, { params }: RouteContext) {
  return withAdminAuth(request, async () => {
    const { id } = await params;
    if (!isValidObjectId(id)) return apiError('Invalid ID format.', 400);

    const doc = await Experience.findByIdAndDelete(id).lean();
    if (!doc) return apiError('Experience entry not found.', 404);

    if (doc.offerLetterUrl) {
      await deleteAssetByUrl(doc.offerLetterUrl).catch(err => console.error("Failed to delete offer letter image on document wipe", err));
    }

    return ok({ deleted: true });
  });
}
