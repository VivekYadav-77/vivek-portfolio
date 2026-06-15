import { NextRequest } from 'next/server';
import { ok, apiError, parseBody, withAdminAuth } from '@/lib/api-helpers';
import SiteConfig from '@/lib/db/models/SiteConfig';

/**
 * GET /api/admin/siteconfig
 *
 * Returns the singleton site configuration document.
 * Admin-only endpoint.
 */
export async function GET(request: NextRequest) {
  return withAdminAuth(request, async () => {
    const config = await SiteConfig.findOne().lean();
    if (!config) {
      return apiError('Site configuration not found. Create one first via POST.', 404);
    }
    return ok(config);
  });
}

/**
 * POST /api/admin/siteconfig
 *
 * Creates the singleton site configuration document.
 * Fails if one already exists — use PATCH to update.
 */
export async function POST(request: NextRequest) {
  return withAdminAuth(request, async () => {
    const existing = await SiteConfig.findOne();
    if (existing) {
      return apiError(
        'Site configuration already exists. Use PATCH /api/admin/siteconfig to update it.',
        409
      );
    }

    const body = await parseBody(request);
    if (!body) {
      return apiError('Request body is required.', 400);
    }

    const config = await SiteConfig.create(body);
    return ok(config, 201);
  });
}

/**
 * PATCH /api/admin/siteconfig
 *
 * Updates the singleton site configuration document (partial update).
 * Creates one if it doesn't exist yet (upsert).
 */
export async function PATCH(request: NextRequest) {
  return withAdminAuth(request, async () => {
    const body = await parseBody(request);
    if (!body) {
      return apiError('Request body is required.', 400);
    }

    const existingConfig = await SiteConfig.findOne().lean();
    const oldResumeUrl = existingConfig?.resumeUrl;
    const newResumeUrl = (body as any).resumeUrl;

    const config = await SiteConfig.findOneAndUpdate(
      {},           // match any document (singleton)
      { $set: body },
      {
        returnDocument: 'after',          // return updated doc
        runValidators: true,
      }
    ).lean();

    if (newResumeUrl !== undefined && oldResumeUrl && oldResumeUrl !== newResumeUrl) {
      const { deleteAssetByUrl } = await import('@/lib/cloudinary');
      await deleteAssetByUrl(oldResumeUrl).catch(err => console.error("Failed to delete old resume", err));
    }

    return ok(config);
  });
}

