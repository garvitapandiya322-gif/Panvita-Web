// lib/mongodb.ts
import mongoose from 'mongoose'

const MONGODB_URI = process.env.MONGODB_URI as string

if (!MONGODB_URI) {
  throw new Error('MONGODB_URI environment variable is not set')
}

// Next.js hot-reload safe: read/write global directly inside connectDB() so
// that concurrent module re-evaluations all see the same promise reference.
declare global {
  // eslint-disable-next-line no-var
  var _mongooseConn: typeof mongoose | undefined
  var _mongoosePromise: Promise<typeof mongoose> | undefined
}

export async function connectDB(): Promise<typeof mongoose> {
  if (global._mongooseConn) return global._mongooseConn

  if (!global._mongoosePromise) {
    global._mongoosePromise = mongoose.connect(MONGODB_URI, { dbName: 'evpedia' })
  }

  global._mongooseConn = await global._mongoosePromise
  return global._mongooseConn
}
