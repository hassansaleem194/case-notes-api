const express = require("express");
const noteRoutes = require("./routes/noteRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(express.json());

app.use("/users/:userId/notes", noteRoutes);

app.use(errorHandler);

module.exports = app;