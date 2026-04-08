import { useEffect, useState } from "react";
import TaskForm from "../components/TaskForm";
import {
    getTasks,
    addTask,
    deleteTask,
    updateTask,
} from "../services/api";

function Task() {
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState("All");

    const fetchTasks = async () => {
        try {
            const res = await getTasks();
            setTasks(res.data);
        } catch (err) {
            console.error("Failed to fetch tasks:", err);
        }

    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // create 
    const handleAdd = async (task) => {
        await addTask(task);
        fetchTasks();
    };

    // delete
    const handleDelete = async (id) => {
        await deleteTask(id);
        fetchTasks();
    };

    // update
    const handleToggle = async (task) => {
        await updateTask(task.id, {
            completed: !task.completed,
        });
        fetchTasks();
    };

    // filter
    const filteredTasks =
        filter === "All"
            ? tasks
            : tasks.filter((t) => t.priority === filter.toLowerCase());

    const completedCount = tasks.filter(t => t.completed).length;
    const pendingCount = tasks.length - completedCount;

    return (
        <div className="container mt-4">
            <h2 className="text-center">To-Do App</h2>

            <TaskForm onAdd={handleAdd} />

            <div className="mb-3">
                <select
                    className="form-select"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option>All</option>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>
            </div>
            <div className="mb-3 text-center">
                <span className="me-3">{completedCount} Completed</span>
                <span>{pendingCount} Pending</span>
            </div>

            <ul className="list-group">
                {filteredTasks.map((task) => (
                    <li
                        key={task.id}
                        className="list-group-item d-flex justify-content-between align-items-center"
                    >
                        <div>
                            <input
                                type="checkbox"
                                checked={task.completed}
                                onChange={() => handleToggle(task)}
                                className="me-2"
                            />

                            <span
                                style={{
                                    textDecoration: task.completed ? "line-through" : "none",
                                }}
                            >
                                {task.title} ({task.priority})
                            </span>
                        </div>

                        <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(task.id)}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Task;