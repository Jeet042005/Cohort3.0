const express = require("express");
const notesRouter = require("./routes/uploads.routes");

console.log("App is running.");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  console.log("get api running successfully");
  res.send("Welcome to the file uploads API or Practice.");
});

app.use("/uploads", notesRouter);

module.exports = app;
