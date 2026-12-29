const crypto = require("crypto");
const tasks = require("../data/task.store");

function validateText(value, fieldName) {
  if (value === undefined) {
    return `${fieldName} is required`;
  }
  if (typeof value !== "string") {
    return `${fieldName} must be a string`;
  }
  if (value.trim().length === 0) {
    return `${fieldName} cannot be empty`;
  }
  return null;
}

function validateUnknownFields(body, allowedFields) {
  const keys = Object.keys(body);
  for (let i = 0; i < keys.length; i += 1) {
    if (!allowedFields.includes(keys[i])) {
      return `Unknown field: ${keys[i]}`;
    }
  }
  return null;
}

function getAllTasks(req, res) {
  return res.status(200).json({
    success: true,
    message: "Tasks retrieved successfully",
    data: tasks
  });
}

function getTaskById(req, res) {
  const task = tasks.find((item) => item.id === req.params.id);
  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  return res.status(200).json({
    success: true,
    message: "Task retrieved successfully",
    data: task
  });
}

function createTask(req, res) {
  const body = req.body && typeof req.body === "object" ? req.body : {};

  const unknownFieldError = validateUnknownFields(body, [
    "title",
    "description",
    "completed"
  ]);
  if (unknownFieldError) {
    return res.status(400).json({ success: false, message: unknownFieldError });
  }

  const titleError = validateText(body.title, "Title");
  if (titleError) {
    return res.status(400).json({ success: false, message: titleError });
  }

  const descriptionError = validateText(body.description, "Description");
  if (descriptionError) {
    return res.status(400).json({ success: false, message: descriptionError });
  }

  if (body.completed !== undefined && typeof body.completed !== "boolean") {
    return res.status(400).json({
      success: false,
      message: "Completed must be a boolean"
    });
  }

  const now = new Date().toISOString();
  const task = {
    id: crypto.randomUUID(),
    title: body.title.trim(),
    description: body.description.trim(),
    completed: body.completed === undefined ? false : body.completed,
    createdAt: now,
    updatedAt: now
  };

  tasks.push(task);

  return res.status(201).json({
    success: true,
    message: "Task created successfully",
    data: task
  });
}

function updateTask(req, res) {
  const taskIndex = tasks.findIndex((item) => item.id === req.params.id);
  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};

  const unknownFieldError = validateUnknownFields(body, [
    "title",
    "description",
    "completed"
  ]);
  if (unknownFieldError) {
    return res.status(400).json({ success: false, message: unknownFieldError });
  }

  const titleError = validateText(body.title, "Title");
  if (titleError) {
    return res.status(400).json({ success: false, message: titleError });
  }

  const descriptionError = validateText(body.description, "Description");
  if (descriptionError) {
    return res.status(400).json({ success: false, message: descriptionError });
  }

  if (body.completed !== undefined && typeof body.completed !== "boolean") {
    return res.status(400).json({
      success: false,
      message: "Completed must be a boolean"
    });
  }

  const existingTask = tasks[taskIndex];
  const updatedTask = {
    id: existingTask.id,
    title: body.title.trim(),
    description: body.description.trim(),
    completed:
      body.completed === undefined ? existingTask.completed : body.completed,
    createdAt: existingTask.createdAt,
    updatedAt: new Date().toISOString()
  };

  tasks[taskIndex] = updatedTask;

  return res.status(200).json({
    success: true,
    message: "Task updated successfully",
    data: updatedTask
  });
}

function deleteTask(req, res) {
  const taskIndex = tasks.findIndex((item) => item.id === req.params.id);
  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  tasks.splice(taskIndex, 1);

  return res.status(200).json({
    success: true,
    message: "Task deleted successfully"
  });
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
