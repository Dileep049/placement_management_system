import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;
const LOCAL_MONGODB_URI = "mongodb://127.0.0.1:27017/placement_portal";

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = {
    conn: null,
    promise: null,
  };
}

async function dbConnect() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    const opts = {
      serverSelectionTimeoutMS: 5000,
    };

    // Try primary MONGODB_URI (MongoDB Atlas) first, fallback to local MongoDB if Atlas connection fails
    cached.promise = mongoose
      .connect(MONGODB_URI, opts)
      .then((conn) => {
        console.log("Successfully connected to MongoDB Atlas.");
        return conn;
      })
      .catch(async (err) => {
        console.warn(
          "MongoDB Atlas connection failed (likely IP Whitelist restriction). Falling back to local MongoDB..."
        );
        return await mongoose.connect(LOCAL_MONGODB_URI, opts).then((conn) => {
          console.log("Successfully connected to local MongoDB instance.");
          return conn;
        });
      });
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (error) {
    cached.promise = null; // Reset promise so retry can occur
    throw new Error(
      `Database Connection Error: ${error.message}. Please check MongoDB Atlas IP Whitelist (0.0.0.0/0) or start local MongoDB.`
    );
  }
}

export default dbConnect;