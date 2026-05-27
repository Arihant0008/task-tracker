const express = require("express");
const { v4: uuidv4 } = require("uuid");

const app = express();

app.use(express.json());

let tasks = [];

// Get all tasks

app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// Get single task

app.get("/tasks/:id", (req, res) => {
  const task = tasks.find((t) => t.id === req.params.id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found",
    });
  }
  res.json(task);
});

// Create a new task

app.post("/tasks", (req, res) => {
  const { title, priority = "medium" } = req.body;

  if (!title) {
    return res.status(400).json({
      message: "Title is required",
    });
  }

  const newTask = {
    id: uuidv4(),
    title,
    status: "pending",
    priority,
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});

// Update a task

app.put("/tasks/:id", (req, res) => {
  const task = tasks.find((t) => t.id === req.params.id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  const { title, status, priority } = req.body;

  if (title !== undefined) task.title = title;
  if (status !== undefined) task.status = status;
  if (priority !== undefined) task.priority = priority;

  res.json(task);
});

// Delete a task
app.delete("/tasks/:id", (req, res) => {
  const index = tasks.findIndex((t) => t.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  tasks.splice(index, 1);

  res.status(204).send();
});

const PORT = 3000

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});