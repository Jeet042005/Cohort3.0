const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://jeetpachpande_db_user:JeetMongo123@cohort-cluster.fen3ykr.mongodb.net/",
    );
    console.log("Database is connected");
  } catch (error) {
    console.log("Database is not connected due this error", error);
  }
};

module.exports = connectDB;
