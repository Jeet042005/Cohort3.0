const express = require("express");
const connectDB = require("./config/db");
const notesRoutes = require("./routes/notes.routes");

const app = express();

connectDB();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello Your Note Application is running");
});

app.use("/api/notes", notesRoutes);

module.exports = app;
