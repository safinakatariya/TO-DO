import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:3000/tasks",
});

export const getTasks = () => API.get("/");
export const addTask = (data) => API.post("/", data);
export const deleteTask = (id) => API.delete(`/${id}`);
export const updateTask = (id, data) => API.put(`/${id}`, data);
