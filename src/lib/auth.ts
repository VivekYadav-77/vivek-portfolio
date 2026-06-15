import jwt, { type JwtPayload, type SignOptions } from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

// ── Constants ────────────────────────────────────────────────────────────

/** Token issuer claim — identifies where the token came from. */
const TOKEN_ISSUER = 'vivek-portfolio';

/** Token subject claim — identifies the token's purpose. */
const TOKEN_SUBJECT = 'admin-auth';

/** Token lifetime. */
const TOKEN_EXPIRY = '24h';

/** bcrypt salt rounds for password hashing. */
const BCRYPT_SALT_ROUNDS = 12;

// ── Types ────────────────────────────────────────────────────────────────

/** Shape of the decoded JWT payload returned by `verifyToken`. */
export interface DecodedToken extends JwtPayload {
  iss: string;
  sub: string;
}

// ── Token functions ──────────────────────────────────────────────────────

/**
 * Signs a JWT with a 7-day expiry, embedding issuer and subject claims.
 *
 * @param payload - Arbitrary data to embed in the token (e.g. `{ role: 'admin' }`).
 * @returns The signed JWT string.
 * @throws Error if `JWT_SECRET` is not set.
 *
 * @example
 * ```ts
 * const token = signToken({ role: 'admin' });
 * ```
 */
export function signToken(payload: object): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error(
      'JWT_SECRET is not defined. Please add it to your environment variables.'
    );
  }

  const options: SignOptions = {
    expiresIn: TOKEN_EXPIRY,
    issuer: TOKEN_ISSUER,
    subject: TOKEN_SUBJECT,
    algorithm: 'HS256',
  };

  return jwt.sign(payload, secret, options);
}

/**
 * Verifies a JWT and returns the decoded payload.
 *
 * Returns `null` (rather than throwing) for invalid / expired tokens,
 * making it safe to use in middleware guards.
 *
 * @param token - The JWT string to verify.
 * @returns The decoded payload, or `null` if verification fails.
 *
 * @example
 * ```ts
 * const decoded = verifyToken(token);
 * if (!decoded) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
 * ```
 */
export function verifyToken(token: string): DecodedToken | null {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    console.error('[Auth] JWT_SECRET is not defined');
    return null;
  }

  try {
    const decoded = jwt.verify(token, secret, {
      issuer: TOKEN_ISSUER,
      subject: TOKEN_SUBJECT,
      algorithms: ['HS256'],
    });

    // jwt.verify can return a string for non-object payloads — guard against that
    if (typeof decoded === 'string') {
      return null;
    }

    return decoded as DecodedToken;
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Token verification failed';
    console.warn(`[Auth] Token verification failed: ${message}`);
    return null;
  }
}

// ── Password functions ───────────────────────────────────────────────────

/**
 * Compares a plain-text password against the stored `ADMIN_PASSWORD_HASH`.
 *
 * @param plainText - The password to verify.
 * @returns `true` if the password matches, `false` otherwise.
 * @throws Error if `ADMIN_PASSWORD_HASH` is not set.
 *
 * @example
 * ```ts
 * const isValid = await verifyPassword(formData.password);
 * if (!isValid) return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
 * ```
 */
export async function verifyPassword(plainText: string): Promise<boolean> {
  const hash = process.env.ADMIN_PASSWORD_HASH;
  if (!hash) {
    throw new Error(
      'ADMIN_PASSWORD_HASH is not defined. Please add it to your environment variables.'
    );
  }

  try {
    return await bcrypt.compare(plainText, hash);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Password comparison failed';
    console.error(`[Auth] Password verification error: ${message}`);
    return false;
  }
}

/**
 * Hashes a plain-text password using bcrypt.
 *
 * Use this utility to generate the `ADMIN_PASSWORD_HASH` env variable value:
 * ```bash
 * npx tsx -e "import { hashPassword } from './src/lib/auth'; hashPassword('your-password').then(console.log)"
 * ```
 *
 * @param plainText - The password to hash.
 * @returns The bcrypt hash string.
 */
export async function hashPassword(plainText: string): Promise<string> {
  try {
    const salt = await bcrypt.genSalt(BCRYPT_SALT_ROUNDS);
    return await bcrypt.hash(plainText, salt);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Password hashing failed';
    console.error(`[Auth] Password hashing error: ${message}`);
    throw new Error(`Password hashing failed: ${message}`);
  }
}
