const NoteModel = require("../models/notes.model");

const createNoteController = async (req, res) => {
  try {
    const { title, description, content } = req.body;

    const newNote = await NoteModel.create({
      title,
      description,
      content,
    });

    res.status(201).json({
      message: "Note created Successfully.",
      data: newNote,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to create note." });
  }
};

const allNotesController = async (req, res) => {
  try {
    const allNotes = await NoteModel.find();

    res.status(200).json({
      success: true,
      message: "All notes fetched successfully.",
      data: allNotes,
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch all the notes.",
    });
  }
};

const singleNoteController = async (req, res) => {
  try {
    const noteId = req.params.id;
    const note = await NoteModel.findById(noteId);

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Note fetched successfully.",
      data: note,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Failed to fetch a note.",
    });
  }
};

const updateNoteController = async (req, res) => {
  try {
    const noteId = req.params.id;

    const body = req.body;

    const updatedNote = await NoteModel.findByIdAndUpdate(noteId, body, {
      new: true,
    });

    if (!updatedNote) {
      return res.status(404).json({
        success: false,
        message: "Note not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Note updated successfully.",
      data: updatedNote,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Failed to update the note.",
    });
  }
};

const deleteNoteController = async (req, res) => {
  try {
    const noteId = req.params.id;
    await NoteModel.findByIdAndDelete(noteId);

    res.status(200).json({
      success: true,
      message: "Note deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Failed to delete a note.",
    });
  }
};

module.exports = {
  createNoteController,
  allNotesController,
  singleNoteController,
  updateNoteController,
  deleteNoteController,
};
