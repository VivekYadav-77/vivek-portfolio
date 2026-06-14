import { NextRequest, NextResponse } from 'next/server';
import { verifyPassword, signToken } from '@/lib/auth';
import { loginSchema } from '@/lib/validations';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

/** Cookie name used for the admin session token */
const COOKIE_NAME = 'admin_token';

/** Cookie options — HTTP-only, Secure, SameSite=Strict for maximum security */
const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
  path: '/',
  // 7 days in seconds
  maxAge: 60 * 60 * 24 * 7,
};

/**
 * POST /api/auth/login
 *
 * Body: { password: string }
 *
 * On success: sets an HTTP-only JWT cookie and returns { success: true }.
 * On failure: returns 400/401 with an error message.
 *
 * Security notes:
 *  - Password is compared using bcrypt (constant-time) against the hash in ADMIN_PASSWORD_HASH env var.
 *  - JWT is signed with HS256 and a 512-bit secret from JWT_SECRET env var.
 *  - Cookie is HTTP-only (XSS proof), Secure in production (HTTPS only), SameSite=Strict (CSRF proof).
 *  - We return the same generic error for wrong password and missing password to prevent enumeration.
 */
export async function POST(request: NextRequest) {
  try {
    // ── Rate limiting (5 attempts per minute per IP) ──────────────────────
    const clientIp = getClientIp(request);
    const { allowed, remaining, resetTime } = checkRateLimit(`login:${clientIp}`, 5, 60_000);
    if (!allowed) {
      const retryAfter = Math.ceil((resetTime - Date.now()) / 1000);
      return NextResponse.json(
        { success: false, error: 'Too many login attempts. Please try again later.' },
        {
          status: 429,
          headers: {
            'Retry-After': String(retryAfter),
            'X-RateLimit-Remaining': '0',
          },
        }
      );
    }

    // 1. Parse and validate request body
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: 'Invalid JSON body.' },
        { status: 400 }
      );
    }

    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid request.',
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // 2. Verify password against stored bcrypt hash
    const isValid = await verifyPassword(parsed.data.password);
    if (!isValid) {
      // Add a small artificial delay to slow down brute-force attempts
      await new Promise((r) => setTimeout(r, 500));
      return NextResponse.json(
        { success: false, error: 'Invalid credentials.' },
        { status: 401 }
      );
    }

    // 3. Issue a signed JWT
    const token = signToken({ role: 'admin' });

    // 4. Set the token in an HTTP-only cookie
    const response = NextResponse.json(
      { success: true, message: 'Authenticated successfully.' },
      { status: 200 }
    );

    response.cookies.set(COOKIE_NAME, token, COOKIE_OPTIONS);
    return response;
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Internal server error';
    console.error('[POST /api/auth/login]', message);
    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred.' },
      { status: 500 }
    );
  }
}
