import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3001/tasks",
});

export const getTasks = () => API.get("/");
export const addTask = (data) => API.post("/", data);
export const deleteTask = (id) => API.delete(`/${id}`);
export const updateTask = (id, data) => API.put(`/${id}`, data);