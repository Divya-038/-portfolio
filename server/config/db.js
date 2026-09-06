const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

let memoryServer;

const connectDB = async () => {
  try {
    let uri = process.env.MONGO_URI;

    if (!uri) {
      console.log("MONGO_URI not set, starting temporary in-memory MongoDB...");
      memoryServer = await MongoMemoryServer.create();
      uri = memoryServer.getUri();
      process.env.MONGO_URI = uri;
    }

    const conn = await mongoose.connect(uri);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    if (!memoryServer) {
      console.warn(
        `MongoDB connection failed (${error.message}). Falling back to temporary in-memory MongoDB...`
      );
      try {
        memoryServer = await MongoMemoryServer.create();
        process.env.MONGO_URI = memoryServer.getUri();
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connected: ${conn.connection.host}`);
        return;
      } catch (fallbackError) {
        console.error(
          `MongoDB in-memory fallback failed: ${fallbackError.message}`
        );
      }
    }

    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
