/**
 * api/lib/db.js
 * Mongoose connection helper with connection caching.
 * In serverless environments (Vercel Functions), each invocation can be a cold
 * start. Caching the connection on `global` avoids opening a new connection on
 * every request while the function container is still warm.
 */

import mongoose from 'mongoose';

const MONGODB_URI_MISSING_MSG =
  'Please define the MONGODB_URI environment variable in your .env file or Vercel project settings.';

/** Cache the mongoose connection across hot reloads in development & across invocations in prod. */
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(MONGODB_URI_MISSING_MSG);
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    };

    cached.promise = mongoose.connect(uri, opts).then((mongooseInstance) => {
      return mongooseInstance;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    cached.conn = null;
    throw error;
  }

  return cached.conn;
}

export default connectDB;
