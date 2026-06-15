/**
 * @fileoverview Admin API routes for managing certificates.
 * GET  /api/admin/certificates  — List all certificates (including hidden).
 * POST /api/admin/certificates  — Create a new certificate.
 */

import { ok, list, apiError, parseBody, withAdminAuth } from '@/lib/api-helpers';
import { validateData, certificateSchema } from '@/lib/validations';
import Certificate from '@/lib/db/models/Certificate';
import type { NextRequest } from 'next/server';

/**
 * GET /api/admin/certificates
 * Returns all certificates (visible and hidden), sorted by `order` ascending.
 */
export async function GET(request: NextRequest) {
  return withAdminAuth(request, async () => {
    const docs = await Certificate.find().sort({ order: 1 }).lean();

    return list(docs, docs.length);
  });
}

/**
 * POST /api/admin/certificates
 * Creates a new certificate document after validating the request body.
 *
 * @returns 201 with the created certificate, or 400 with validation field errors.
 */
export async function POST(request: NextRequest) {
  return withAdminAuth(request, async () => {
    const body = await parseBody(request);

    if (body === null) {
      return apiError('Request body is missing or malformed.', 400);
    }

    const result = validateData(certificateSchema, body);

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

    // If a certificate already has this order, shift others down
    if (result.data.order !== undefined) {
      const existingWithSameOrder = await Certificate.findOne({ order: result.data.order }).lean();
      if (existingWithSameOrder) {
        await Certificate.updateMany(
          { order: { $gte: result.data.order } },
          { $inc: { order: 1 } }
        );
      }
    }

    const doc = await Certificate.create(result.data);

    return ok(doc, 201);
  });
}

