import { getAllTasks, createTask, deleteTask, updateTask } from "../models/taskModel.js";

// all
export const getTasks = (req, res) => {
  getAllTasks((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

// add
export const addTask = (req, res) => {
  const { title, priority } = req.body;

  if (!title || !priority) {
    return res.status(400).json({ message: "All fields required" });
  }

  createTask(title, priority, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({ message: "Task created" });
  });
};

// delete
export const taskDeletion = (req, res) => {
  const { id } = req.params;

  deleteTask(id, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Task deleted" });
  });
};

// updating 
export const toggleTask = (req, res) => {
  const { completed } = req.body;
  const { id } = req.params;

  updateTask(id, completed, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Task updated" });
  });
};
