import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected sucessfully");
  } catch (error) {
    console.log("Error connecting to the database:", error);
    process.exit(1);
  }
};

export default connectDB;
