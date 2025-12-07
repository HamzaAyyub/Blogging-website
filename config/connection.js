import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const mongoUri = process.env.MONGOURI;
const connectDB = async () => {
  try {
    await mongoose.connect(mongoUri);
    console.log(" MongoDB connected successfully!");
  } 
  catch (error) {
    console.error("MongoDB connection error:", error.message);
  }
};
export default connectDB;
