import { NextResponse } from 'next/server';

const COOKIE_NAME = 'admin_token';

/**
 * POST /api/auth/logout
 *
 * Clears the admin session cookie.
 * No body required.
 */
export async function POST() {
  const response = NextResponse.json(
    { success: true, message: 'Logged out successfully.' },
    { status: 200 }
  );

  // Overwrite the cookie with an expired value to force browser deletion
  response.cookies.set(COOKIE_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 0,
  });

  return response;
}
