const express = require("express");
const taskRoutes = require("./routes/task.routes");
const notFound = require("./middleware/notFound.middleware");
const errorHandler = require("./middleware/error.middleware");

const app = express();

app.use(express.json());
app.use("/tasks", taskRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
