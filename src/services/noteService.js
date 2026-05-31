const Note = require("../models/Note");

async function createNote(userId, body) {
  if (!body.type || !body.text) {
    const error = new Error("type and text are required");
    error.statusCode = 400;
    throw error;
  }

  return Note.create({
    userId,
    type: body.type,
    text: body.text
  });
}

async function getNotesForUser(userId, query) {
  const filter = { userId };

  if (query.type) {
    filter.type = query.type;
  }

  if (query.keyword) {
    filter.text = { $regex: query.keyword, $options: "i" };
  }

  if (query.from || query.to) {
    filter.createdAt = {};

    if (query.from) {
      filter.createdAt.$gte = new Date(query.from);
    }

    if (query.to) {
      filter.createdAt.$lte = new Date(query.to);
    }
  }

  return Note.find(filter).sort({ createdAt: -1 });
}

module.exports = {
  createNote,
  getNotesForUser
};