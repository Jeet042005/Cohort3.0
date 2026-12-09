const express = require("express");
const connectDB = require("./config/db");
const NoteModel = require("./models/notes.model");

const app = express();
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
  res.send("request is accepted and processed.");
});

app.post("/notes", async (req, res) => {
  try {
    const { title, description } = req.body;
    const newNote = await NoteModel.create({ title, description });

    res.status(201).json({
      success: true,
      message: "Note created successfully.",
      data: newNote,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Check your request.",
    });
  }
});

module.exports = app;
