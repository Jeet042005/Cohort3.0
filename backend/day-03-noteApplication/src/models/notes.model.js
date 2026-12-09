const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
    minlength: 20,
  },
  content: {
    type: String,
    required: true,
  },
});

const NoteModel = mongoose.model("Note", noteSchema);

module.exports = NoteModel;
