const express = require("express");
const noteController = require("../controllers/noteController");

const router = express.Router({ mergeParams: true });

router.post("/", noteController.createNote);
router.get("/", noteController.getNotesForUser);

module.exports = router;