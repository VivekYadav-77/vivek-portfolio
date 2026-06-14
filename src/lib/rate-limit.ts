/**
 * @fileoverview In-memory rate limiter for serverless API routes.
 *
 * Uses a sliding window approach with automatic cleanup of expired entries.
 * Suitable for single-instance deployments (Vercel, etc.).
 * For multi-instance production deployments, consider a Redis-backed solution.
 */

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

/** Cleans up expired entries every 60 seconds to prevent memory leaks. */
let cleanupInterval: ReturnType<typeof setInterval> | null = null;

function startCleanup() {
  if (cleanupInterval) return;
  cleanupInterval = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of rateLimitStore) {
      if (now > entry.resetTime) {
        rateLimitStore.delete(key);
      }
    }
  }, 60_000);

  // Allow the process to exit cleanly
  if (typeof cleanupInterval === 'object' && 'unref' in cleanupInterval) {
    cleanupInterval.unref();
  }
}

/**
 * Checks whether a given identifier (typically an IP address) has exceeded
 * the allowed number of requests within the specified time window.
 *
 * @param identifier  - Unique key for the requester (e.g. IP address).
 * @param maxRequests - Maximum number of requests allowed in the window.
 * @param windowMs    - Time window in milliseconds.
 * @returns An object with `allowed` (boolean) and `remaining` (number of requests left).
 *
 * @example
 * ```ts
 * const ip = request.headers.get('x-forwarded-for') ?? 'unknown';
 * const { allowed, remaining } = checkRateLimit(ip, 10, 60_000);
 * if (!allowed) {
 *   return new Response('Too many requests', { status: 429 });
 * }
 * ```
 */
export function checkRateLimit(
  identifier: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; remaining: number; resetTime: number } {
  startCleanup();

  const now = Date.now();
  const entry = rateLimitStore.get(identifier);

  // No existing entry or window has expired — start a new window
  if (!entry || now > entry.resetTime) {
    const resetTime = now + windowMs;
    rateLimitStore.set(identifier, { count: 1, resetTime });
    return { allowed: true, remaining: maxRequests - 1, resetTime };
  }

  // Within the window — increment the counter
  entry.count += 1;

  if (entry.count > maxRequests) {
    return { allowed: false, remaining: 0, resetTime: entry.resetTime };
  }

  return {
    allowed: true,
    remaining: maxRequests - entry.count,
    resetTime: entry.resetTime,
  };
}

/**
 * Extracts the client IP address from a Next.js request.
 * Checks `x-forwarded-for` first (set by reverse proxies like Vercel),
 * then falls back to `x-real-ip`, and finally a default value.
 */
export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    // x-forwarded-for can contain multiple IPs; the first is the client
    return forwarded.split(',')[0].trim();
  }

  return request.headers.get('x-real-ip') ?? 'unknown';
}
