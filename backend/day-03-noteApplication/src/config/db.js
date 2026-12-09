const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/NotesDB");
    console.log("Connected to the database successfully.");
  } catch (error) {
    console.log("Error connecting to the database:", error);
  }
};

module.exports = connectDB;
