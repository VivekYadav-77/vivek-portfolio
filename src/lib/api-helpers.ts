/**
 * @fileoverview Shared utilities for API route handlers.
 * Provides consistent error responses, request parsing helpers, and
 * a wrapper for protected admin routes.
 */

import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db/connection';
import type { ApiErrorResponse } from '@/types';
import { verifyToken } from '@/lib/auth';

// ── Response helpers ─────────────────────────────────────────────────────────

/** Returns a 200 JSON success response. */
export function ok<T>(data: T, status = 200): NextResponse {
  return NextResponse.json({ success: true, data }, { status });
}

/** Returns a paginated list response. */
export function list<T>(data: T[], total: number, status = 200): NextResponse {
  return NextResponse.json({ success: true, data, total }, { status });
}

/** Returns a JSON error response. */
export function apiError(
  message: string,
  status: number,
  details?: Record<string, string[]>
): NextResponse<ApiErrorResponse> {
  const body: ApiErrorResponse = { success: false, error: message };
  if (details) body.details = details;
  return NextResponse.json(body, { status });
}

// ── Request parsing ──────────────────────────────────────────────────────────

/**
 * Safely parses the JSON body of a request.
 * Returns `null` if the body is missing or malformed.
 */
export async function parseBody<T = unknown>(
  request: NextRequest
): Promise<T | null> {
  try {
    const text = await request.text();
    if (!text) return null;
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

/**
 * Extracts pagination params from URL search params.
 * Defaults: page=1, limit=50 (capped at 100).
 */
export function getPagination(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const page = Math.max(1, parseInt(sp.get('page') ?? '1', 10));
  const limit = Math.min(100, Math.max(1, parseInt(sp.get('limit') ?? '50', 10)));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
}

// ── DB wrapper ───────────────────────────────────────────────────────────────

/**
 * Wraps a route handler with a MongoDB connection and standard error handling.
 * Use this in every API route handler.
 *
 * @example
 * ```ts
 * export function GET(req: NextRequest) {
 *   return withDB(req, async () => {
 *     const docs = await Project.find();
 *     return ok(docs);
 *   });
 * }
 * ```
 */
export async function withDB(
  _request: NextRequest,
  handler: () => Promise<NextResponse>
): Promise<NextResponse> {
  try {
    await connectDB();
    return await handler();
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Internal server error';
    console.error('[API Error]', message);

    // Distinguish validation / not-found errors from true server errors
    if (message.includes('not found') || message.includes('Cast to ObjectId')) {
      return apiError('Resource not found.', 404);
    }
    if (message.includes('validation failed') || message.includes('duplicate key')) {
      return apiError(`Validation error: ${message}`, 422);
    }

    return apiError('An unexpected server error occurred.', 500);
  }
}

/**
 * Wraps an admin API route with authentication verification.
 * Use this in every admin API route handler.
 */
export async function withAdminAuth(
  request: NextRequest,
  handler: () => Promise<NextResponse>
): Promise<NextResponse> {
  const token = request.cookies.get('admin_token')?.value;
  if (!token) return apiError('Unauthorized.', 401);
  const decoded = verifyToken(token);
  if (!decoded) return apiError('Invalid or expired session.', 401);
  return withDB(request, handler);
}

// ── ID validation ────────────────────────────────────────────────────────────

/** 24-hex character MongoDB ObjectId regex */
const OBJECT_ID_RE = /^[0-9a-fA-F]{24}$/;

/** Returns true if `id` is a valid MongoDB ObjectId string. */
export function isValidObjectId(id: string): boolean {
  return OBJECT_ID_RE.test(id);
}
