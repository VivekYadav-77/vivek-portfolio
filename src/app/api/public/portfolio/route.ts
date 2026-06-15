import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db/connection';
import Project from '@/lib/db/models/Project';
import Certificate from '@/lib/db/models/Certificate';
import TechStack from '@/lib/db/models/TechStack';
import Education from '@/lib/db/models/Education';
import Experience from '@/lib/db/models/Experience';
import Achievement from '@/lib/db/models/Achievement';
import SiteConfig from '@/lib/db/models/SiteConfig';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

/**
 * GET /api/public/portfolio
 *
 * Returns ALL public portfolio data in a single request.
 * Used by the main portfolio page (Server Component) to hydrate the UI
 * in a single round-trip rather than 7 separate fetches.
 *
 * All collections filtered to isVisible: true and sorted by order asc.
 * SiteConfig is always included (singleton, no filter).
 *
 * Response: {
 *   success: true,
 *   data: { projects, certificates, techStacks, education, experience, achievements, siteConfig }
 * }
 */
export async function GET(request: NextRequest) {
  try {
    // ── Rate limiting (30 requests per minute per IP) ──────────────────────
    const clientIp = getClientIp(request);
    const { allowed, remaining, resetTime } = checkRateLimit(`portfolio:${clientIp}`, 30, 60_000);
    if (!allowed) {
      const retryAfter = Math.ceil((resetTime - Date.now()) / 1000);
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please try again later.' },
        {
          status: 429,
          headers: {
            'Retry-After': String(retryAfter),
            'X-RateLimit-Remaining': '0',
          },
        }
      );
    }

    await connectDB();

    // Fetch all collections in parallel for maximum performance
    const [
      projects,
      certificates,
      techStacks,
      education,
      experience,
      achievements,
      siteConfig,
    ] = await Promise.all([
      Project.find({ isVisible: true }).sort({ order: 1 }).lean(),
      Certificate.find({ isVisible: true }).sort({ order: 1 }).lean(),
      TechStack.find({ isVisible: true }).sort({ order: 1 }).lean(),
      Education.find({ isVisible: true }).sort({ order: 1 }).lean(),
      Experience.find({ isVisible: true }).sort({ order: 1 }).lean(),
      Achievement.find({ isVisible: true }).sort({ order: 1 }).lean(),
      SiteConfig.findOne().lean(),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        projects,
        certificates,
        techStacks,
        education,
        experience,
        achievements,
        siteConfig,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to fetch portfolio data';
    console.error('[GET /api/public/portfolio]', message);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch portfolio data.' },
      { status: 500 }
    );
  }
}
