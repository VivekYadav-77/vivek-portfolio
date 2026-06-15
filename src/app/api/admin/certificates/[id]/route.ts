/**
 * @fileoverview Admin API routes for a single certificate by ID.
 * GET    /api/admin/certificates/[id]  — Fetch a single certificate.
 * PATCH  /api/admin/certificates/[id]  — Partially update a certificate.
 * DELETE /api/admin/certificates/[id]  — Delete a certificate.
 */

import { ok, apiError, parseBody, withAdminAuth, isValidObjectId } from '@/lib/api-helpers';
import { validateData, certificateSchema } from '@/lib/validations';
import Certificate from '@/lib/db/models/Certificate';
import { deleteAssetByUrl } from '@/lib/cloudinary';
import type { NextRequest } from 'next/server';

type RouteContext = { params: Promise<{ id: string }> };

/**
 * GET /api/admin/certificates/[id]
 * Returns a single certificate by its MongoDB ObjectId.
 *
 * @returns 200 with the certificate document, 400 for invalid ID, or 404 if not found.
 */
export async function GET(request: NextRequest, { params }: RouteContext) {
  return withAdminAuth(request, async () => {
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return apiError('Invalid ID.', 400);
    }

    const doc = await Certificate.findById(id).lean();

    if (!doc) {
      return apiError('Certificate not found.', 404);
    }

    return ok(doc);
  });
}

/**
 * PATCH /api/admin/certificates/[id]
 * Partially updates a certificate using the partial certificate schema.
 *
 * @returns 200 with the updated document, 400 for invalid ID/body, or 404 if not found.
 */
export async function PATCH(request: NextRequest, { params }: RouteContext) {
  return withAdminAuth(request, async () => {
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return apiError('Invalid ID.', 400);
    }

    const body = await parseBody(request);

    if (body === null) {
      return apiError('Request body is missing or malformed.', 400);
    }

    const result = validateData(certificateSchema.partial(), body);

    if (!result.success) {
      const fieldErrors = result.errors.reduce<Record<string, string[]>>(
        (acc, issue) => {
          const key = issue.path.join('.') || 'general';
          (acc[key] ??= []).push(issue.message);
          return acc;
        },
        {}
      );
      return apiError('Validation failed.', 400, fieldErrors);
    }

    const existingCert = await Certificate.findById(id).lean();
    if (!existingCert) {
      return apiError('Certificate not found.', 404);
    }
    
    // If order is being updated, shift other certificates if necessary
    if (result.data.order !== undefined && result.data.order !== existingCert.order) {
      const existingWithSameOrder = await Certificate.findOne({ 
        order: result.data.order, 
        _id: { $ne: id } 
      }).lean();
      
      if (existingWithSameOrder) {
        await Certificate.updateMany(
          { order: { $gte: result.data.order }, _id: { $ne: id } },
          { $inc: { order: 1 } }
        );
      }
    }

    const oldImageUrl = existingCert.imageUrl;
    const newImageUrl = result.data.imageUrl;

    const doc = await Certificate.findByIdAndUpdate(
      id,
      result.data,
      { returnDocument: 'after', runValidators: true }
    ).lean();

    if (!doc) {
      return apiError('Certificate not found.', 404);
    }

    if (newImageUrl !== undefined && oldImageUrl && oldImageUrl !== newImageUrl) {
      await deleteAssetByUrl(oldImageUrl).catch(err => console.error("Failed to delete old certificate image", err));
    }

    return ok(doc);
  });
}

/**
 * DELETE /api/admin/certificates/[id]
 * Deletes a certificate by its MongoDB ObjectId.
 *
 * @returns 200 with `{ deleted: true }`, 400 for invalid ID, or 404 if not found.
 */
export async function DELETE(request: NextRequest, { params }: RouteContext) {
  return withAdminAuth(request, async () => {
    const { id } = await params;

    if (!isValidObjectId(id)) {
      return apiError('Invalid ID.', 400);
    }

    const doc = await Certificate.findByIdAndDelete(id).lean();

    if (!doc) {
      return apiError('Certificate not found.', 404);
    }

    if (doc.imageUrl) {
      await deleteAssetByUrl(doc.imageUrl).catch(err => console.error("Failed to delete certificate image on document wipe", err));
    }

    return ok({ deleted: true });
  });
}
