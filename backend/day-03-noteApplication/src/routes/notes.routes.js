const express = require("express");
const {
  createNoteController,
  allNotesController,
  singleNoteController,
  updateNoteController,
  deleteNoteController,
} = require("../controllers/notes.controller");

const NoteModel = require("../models/notes.model");

const router = express.Router();

router.post("/create-note", createNoteController);

router.get("/read-allNotes", allNotesController);

router.get("/:id", singleNoteController);

router.put("/:id", updateNoteController);

router.delete("/:id", deleteNoteController);

module.exports = router;
