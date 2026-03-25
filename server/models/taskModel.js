import db from "../config/db.js";

// all
export const getAllTasks = (callback) => {
  db.query("SELECT * FROM tasks", callback);
};

// create
export const createTask = (title, priority, callback) => {
  db.query(
    "INSERT INTO tasks (title, priority, completed) VALUES (?, ?, false)",
    [title, priority],
    callback,
  );
};

// delete
export const deleteTask = (id, callback) => {
  db.query("DELETE FROM tasks WHERE id = ?", [id], callback);
};

// update
export const updateTask = (id, completed, callback) => {
  db.query(
    "UPDATE tasks SET completed = ? WHERE id = ?",
    [completed, id],
    callback,
  );
};
