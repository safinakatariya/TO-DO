import express from "express"
import { addTask, getTasks, taskDeletion, toggleTask } from "../controllers/taskController.js";


const router = express.Router();

router.get("/", getTasks);
router.post("/", addTask);
router.delete("/:id", taskDeletion);
router.put("/:id", toggleTask);

export default router;
