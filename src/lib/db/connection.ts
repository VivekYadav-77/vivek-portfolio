import mongoose from 'mongoose';

/**
 * Global augmentation to cache the MongoDB connection promise.
 * In serverless / Next.js dev environments, modules can be re-evaluated
 * on every hot-reload. Caching the promise on `globalThis` ensures we
 * reuse the same connection instead of opening a new one each time.
 */
declare global {
  // eslint-disable-next-line no-var
  var _mongoosePromise: Promise<typeof mongoose> | undefined;
}

const MONGODB_URI = process.env.MONGODB_URI;

/** Mongoose connection options tuned for serverless environments. */
const connectionOptions: mongoose.ConnectOptions = {
  bufferCommands: false, // Fail fast instead of buffering when disconnected
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
};

/**
 * Connects to MongoDB Atlas and returns the cached mongoose instance.
 *
 * Uses a cached promise on `globalThis` so that:
 *  - In development, hot-reloads don't open extra connections.
 *  - In production (serverless), concurrent invocations share a connection.
 *
 * @returns The connected mongoose instance.
 * @throws Error if the connection fails after retries.
 *
 * @example
 * ```ts
 * import { connectDB } from '@/lib/db/connection';
 *
 * export async function GET() {
 *   await connectDB();
 *   const docs = await MyModel.find();
 *   return Response.json(docs);
 * }
 * ```
 */
export async function connectDB(): Promise<typeof mongoose> {
  if (!MONGODB_URI) {
    throw new Error(
      'MONGODB_URI is not defined. Please add it to your environment variables.'
    );
  }

  // If we already have a ready connection, return immediately
  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  // Reuse the cached promise if one exists
  if (globalThis._mongoosePromise) {
    try {
      return await globalThis._mongoosePromise;
    } catch {
      // Previous attempt failed — clear the cache and retry below
      globalThis._mongoosePromise = undefined;
    }
  }

  try {
    globalThis._mongoosePromise = mongoose.connect(
      MONGODB_URI as string,
      connectionOptions
    );

    const conn = await globalThis._mongoosePromise;

    console.log(`[MongoDB] Connected to ${conn.connection.host}`);
    return conn;
  } catch (error) {
    // Clear the cache so the next call can retry
    globalThis._mongoosePromise = undefined;

    const message =
      error instanceof Error ? error.message : 'Unknown connection error';
    console.error(`[MongoDB] Connection failed: ${message}`);
    throw new Error(`Failed to connect to MongoDB: ${message}`);
  }
}

// ── Connection event listeners (registered once) ────────────────────────
mongoose.connection.on('error', (err) => {
  console.error(`[MongoDB] Connection error: ${err.message}`);
});

mongoose.connection.on('disconnected', () => {
  console.warn('[MongoDB] Disconnected from database');
  globalThis._mongoosePromise = undefined;
});

export default connectDB;
