import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';

/**
 * Next.js Proxy (formerly Middleware) — runs on the Edge before every matched request.
 *
 * Protected routes:
 *  - /admin/*         → Admin panel pages (redirect to /admin/login if unauthenticated)
 *  - /api/admin/*     → Admin write APIs (return 401 JSON if unauthenticated)
 *
 * Public routes (always allowed):
 *  - /admin/login     → Login page itself
 *  - /api/auth/*      → Auth endpoints (login / logout / me)
 *  - /api/public/*    → Public read-only portfolio data endpoints
 */

const COOKIE_NAME = 'admin_token';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ── Always allow the login page & auth/public API routes ─────────────────
  if (
    pathname === '/admin/login' ||
    pathname.startsWith('/api/auth/') ||
    pathname.startsWith('/api/public/')
  ) {
    return NextResponse.next();
  }

  // ── Protect /admin/* pages ────────────────────────────────────────────────
  if (pathname.startsWith('/admin')) {
    const token = request.cookies.get(COOKIE_NAME)?.value;
    const decoded = token ? verifyToken(token) : null;

    if (!decoded) {
      // Redirect to login, preserving the intended destination
      const loginUrl = new URL('/admin/login', request.url);
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Valid token — add a header so API routes can read the identity
    const response = NextResponse.next();
    response.headers.set('x-admin-id', decoded.sub ?? 'admin');
    return response;
  }

  // ── Protect /api/admin/* routes ───────────────────────────────────────────
  if (pathname.startsWith('/api/admin/')) {
    const token = request.cookies.get(COOKIE_NAME)?.value;
    const decoded = token ? verifyToken(token) : null;

    if (!decoded) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized — valid admin token required.' },
        { status: 401 }
      );
    }

    // Forward the decoded identity to the API handler
    const response = NextResponse.next();
    response.headers.set('x-admin-id', decoded.sub ?? 'admin');
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all paths EXCEPT:
     *  - _next/static  (static files)
     *  - _next/image   (image optimisation)
     *  - favicon.ico
     *  - public folder files (images, svg, etc.)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|pdf)$).*)',
  ],
};
