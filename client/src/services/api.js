import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:3000",
});

export const getTasks = () => API.get("/tasks");
export const addTask = (data) => API.post("/tasks", data);
export const deleteTask = (id) => API.delete(`/tasks/${id}`);
export const updateTask = (id, data) => API.put(`/tasks/${id}`, data);