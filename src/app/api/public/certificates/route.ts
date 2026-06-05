/**
 * @fileoverview Public API route for listing visible certificates.
 * GET /api/public/certificates
 */

import { list, withDB } from '@/lib/api-helpers';
import Certificate from '@/lib/db/models/Certificate';
import type { NextRequest } from 'next/server';

/**
 * GET /api/public/certificates
 * Returns all certificates where `isVisible` is true, sorted by `order` ascending.
 * No authentication required.
 */
export async function GET(request: NextRequest) {
  return withDB(request, async () => {
    const docs = await Certificate.find({ isVisible: true })
      .sort({ order: 1 })
      .lean();

    return list(docs, docs.length);
  });
}
