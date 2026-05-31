const noteService = require("../services/noteService");

async function createNote(req, res, next) {
  try {
    const note = await noteService.createNote(req.params.userId, req.body);
    res.status(201).json(note);
  } catch (error) {
    next(error);
  }
}

async function getNotesForUser(req, res, next) {
  try {
    const notes = await noteService.getNotesForUser(
      req.params.userId,
      req.query
    );

    res.status(200).json(notes);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createNote,
  getNotesForUser
};