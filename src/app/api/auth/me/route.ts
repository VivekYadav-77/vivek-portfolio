import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';

const COOKIE_NAME = 'admin_token';

/**
 * GET /api/auth/me
 *
 * Returns the current authentication status.
 * Used by the admin panel to check if the session is still valid.
 *
 * Response:
 *  - 200 { success: true, authenticated: true, role: 'admin' }
 *  - 401 { success: false, authenticated: false, error: '...' }
 */
export async function GET(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value;

  if (!token) {
    return NextResponse.json(
      { success: false, authenticated: false, error: 'No session found.' },
      { status: 401 }
    );
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return NextResponse.json(
      { success: false, authenticated: false, error: 'Invalid or expired session.' },
      { status: 401 }
    );
  }

  return NextResponse.json(
    { success: true, authenticated: true, role: decoded['role'] ?? 'admin' },
    { status: 200 }
  );
}
