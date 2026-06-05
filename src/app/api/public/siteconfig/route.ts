import { NextRequest } from 'next/server';
import { ok, apiError, parseBody, withDB } from '@/lib/api-helpers';
import SiteConfig from '@/lib/db/models/SiteConfig';

/**
 * GET /api/public/siteconfig
 *
 * Returns the singleton site configuration document (owner info, social links, etc.).
 * Public endpoint — no authentication required.
 */
export async function GET(request: NextRequest) {
  return withDB(request, async () => {
    const config = await SiteConfig.findOne().lean();
    if (!config) {
      return apiError('Site configuration not found.', 404);
    }
    return ok(config);
  });
}
