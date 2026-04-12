import mongoose from "mongoose";

let dbConnected = false;

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: process.env.MONGO_DB_NAME || "SwayamNetAI",
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000
    });
    dbConnected = true;
    console.log("MongoDB Connected");
  } catch (error) {
    dbConnected = false;
    console.error("MongoDB unavailable. Running in fallback mode.");
    console.error(error.message);
  }
};

export const isDatabaseConnected = () => dbConnected;

export default connectDB;