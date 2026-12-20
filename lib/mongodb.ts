import mongoose from 'mongoose'

const MONGODB_URI = process.env.MONGODB_URI

declare global {
  var _mongooseConn: typeof mongoose | undefined
  var _mongoosePromise: Promise<typeof mongoose> | undefined
}

export async function connectDB(): Promise<typeof mongoose> {
  if (!MONGODB_URI) {
    throw new Error('MONGODB_URI environment variable is not set')
  }

  if (global._mongooseConn && global._mongooseConn.connection.readyState === 1) {
    return global._mongooseConn
  }

  if (!global._mongoosePromise) {
    global._mongoosePromise = mongoose
      .connect(MONGODB_URI, {
        dbName: 'evpedia',
        serverSelectionTimeoutMS: 3000,
        connectTimeoutMS: 3000,
      })
      .catch((err) => {
        global._mongoosePromise = undefined
        throw err
      })
  }

  global._mongooseConn = await global._mongoosePromise
  return global._mongooseConn
}
