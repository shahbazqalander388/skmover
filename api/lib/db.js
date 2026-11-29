/**
 * api/lib/db.js
 * Mongoose connection helper with connection caching.
 * In serverless environments (Vercel Functions), each invocation can be a cold
 * start. Caching the connection on `global` avoids opening a new connection on
 * every request while the function container is still warm.
 */

import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    'Please define the MONGODB_URI environment variable in your .env file or Vercel project settings.'
  );
}

/** Cache the mongoose connection across hot reloads in development & across invocations in prod. */
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongooseInstance) => {
      return mongooseInstance;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}

export default connectDB;
